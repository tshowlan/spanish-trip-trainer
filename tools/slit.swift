// swift tools/slit.swift <video> <out.png> <t0> <t1> <fps> <xfrac> <stripW> <row0> <row1> : (rows in the video's own pixels; the match uses row0 to row1 only)
// a slit scan. One narrow column of every frame, side by side: time runs left to right,
// so anything that moves up or down shows as a step in the horizontal lines. Also prints, per frame, how many pixel rows the column moved against the first frame.
import AVFoundation
import AppKit
let a = CommandLine.arguments
let url = URL(fileURLWithPath: a[1]); let out = a[2]
let t0 = Double(a[3])!, t1 = Double(a[4])!, fps = Double(a[5])!, xf = Double(a[6])!, sw = Int(a[7])!
let R0 = Int(a[8])!, R1 = Int(a[9])!
let asset = AVURLAsset(url: url)
let gen = AVAssetImageGenerator(asset: asset)
gen.appliesPreferredTrackTransform = true
gen.requestedTimeToleranceBefore = .zero; gen.requestedTimeToleranceAfter = .zero
var cols: [(Double, [UInt8], Int, Int)] = []   // t, gray strip (sw x h), w, h
var H = 0
var t = t0
while t <= t1 {
  if let im = try? gen.copyCGImage(at: CMTime(seconds: t, preferredTimescale: 6000), actualTime: nil) {
    let w = im.width, h = im.height; H = h
    let x0 = min(w - sw, max(0, Int(Double(w) * xf)))
    var buf = [UInt8](repeating: 0, count: sw * h)
    let ctx = CGContext(data: &buf, width: sw, height: h, bitsPerComponent: 8, bytesPerRow: sw, space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue)!
    ctx.draw(im, in: CGRect(x: -x0, y: 0, width: w, height: h))
    cols.append((t, buf, sw, h))
  }
  t += 1.0 / fps
}
print("frames", cols.count, "height", H)
// row profile = mean gray of the strip per row; shift = the offset (-12...12) that best matches frame 0's profile
func profile(_ c: [UInt8]) -> [Double] { (0..<H).map { r in var s = 0; for x in 0..<sw { s += Int(c[r * sw + x]) }; return Double(s) / Double(sw) } }
let p0 = profile(cols[0].1)
var line = ""
for (i, c) in cols.enumerated() {
  let p = profile(c.1); var best = 0; var bestE = Double.infinity
  for d in -14...14 { var e = 0.0; var n = 0; for r in R0..<R1 { let q = r + d; if q < 0 || q >= H { continue }; let v = p[q] - p0[r]; e += v * v; n += 1 }; e /= Double(n); if e < bestE { bestE = e; best = d } }
  line += String(format: "%.2f:%d ", c.0, best)
  if (i + 1) % 15 == 0 { print(line); line = "" }
}
print(line)
let W = cols.count * sw
var img = [UInt8](repeating: 0, count: W * H)
for (i, c) in cols.enumerated() { for r in 0..<H { for x in 0..<sw { img[r * W + i * sw + x] = c.1[r * sw + x] } } }
let ctx = CGContext(data: &img, width: W, height: H, bitsPerComponent: 8, bytesPerRow: W, space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue)!
let rep = NSBitmapImageRep(cgImage: ctx.makeImage()!)
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: out))
