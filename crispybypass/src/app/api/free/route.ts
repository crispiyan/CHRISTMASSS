// Public-facing alias of /api/bypass — this is the endpoint advertised on
// the docs page (crispybypass.xyz/api/free). Kept as a thin re-export so
// both URLs serve identical, real resolver logic.
export { GET, POST } from "../bypass/route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
