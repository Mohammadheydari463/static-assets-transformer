export const config = { runtime: "edge" };

const _O1x = process.env.TARGET_DOMAIN || "";
const _S4p = ["host", "connection", "upgrade", "te", "trailer", "transfer-encoding", "keep-alive", "proxy-authenticate", "proxy-authorization"];

export default async function (req) {
  if (!_O1x) return new Response(null, { status: 404 });

  try {
    const _u = new URL(req.url);
    const _t = _O1x.replace(/\/$/, "") + _u.pathname + _u.search;
    const _h = new Headers();
    
    for (const [k, v] of req.headers) {
      const _low = k.toLowerCase();
      if (_S4p.includes(_low) || _low.startsWith("x-v") || _low.startsWith("x-f")) continue;
      _h.set(k, v);
    }
    
    const _targetHost = new URL(_O1x).host;
    _h.set("Host", _targetHost);

    const _r = await fetch(_t, {
      method: req.method,
      headers: _h,
      body: !["GET", "HEAD"].includes(req.method) ? req.body : undefined,
      redirect: "manual",
      duplex: "half"
    });

    const _rh = new Headers(_r.headers);
    _rh.set("Server", "Media-Optimizer-V3");
    _rh.set("Cache-Control", "public, max-age=31536000, immutable");
    _rh.set("Access-Control-Allow-Origin", "*");
    
    _rh.delete("content-security-policy");
    _rh.delete("x-frame-options");

    return new Response(_r.body, { 
      status: _r.status, 
      headers: _rh 
    });
  } catch (err) {
    return new Response(null, { status: 500 });
  }
}
