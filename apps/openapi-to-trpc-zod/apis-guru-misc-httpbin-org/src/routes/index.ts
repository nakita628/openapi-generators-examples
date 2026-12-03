import { initTRPC } from '@trpc/server'
import { absoluteRedirectRouter } from './absolute-redirect'
import { anythingRouter } from './anything'
import { base64Router } from './base64'
import { basicAuthRouter } from './basic-auth'
import { bearerRouter } from './bearer'
import { brotliRouter } from './brotli'
import { bytesRouter } from './bytes'
import { cacheRouter } from './cache'
import { cookiesRouter } from './cookies'
import { deflateRouter } from './deflate'
import { delayRouter } from './delay'
import { deleteRouter } from './delete'
import { denyRouter } from './deny'
import { digestAuthRouter } from './digest-auth'
import { dripRouter } from './drip'
import { encodingRouter } from './encoding'
import { etagRouter } from './etag'
import { getRouter } from './get'
import { gzipRouter } from './gzip'
import { headersRouter } from './headers'
import { hiddenBasicAuthRouter } from './hidden-basic-auth'
import { htmlRouter } from './html'
import { imageRouter } from './image'
import { ipRouter } from './ip'
import { jsonRouter } from './json'
import { linksRouter } from './links'
import { patchRouter } from './patch'
import { postRouter } from './post'
import { putRouter } from './put'
import { rangeRouter } from './range'
import { redirectToRouter } from './redirect-to'
import { redirectRouter } from './redirect'
import { relativeRedirectRouter } from './relative-redirect'
import { responseHeadersRouter } from './response-headers'
import { robotsTxtRouter } from './robots-txt'
import { statusRouter } from './status'
import { streamBytesRouter } from './stream-bytes'
import { streamRouter } from './stream'
import { userAgentRouter } from './user-agent'
import { uuidRouter } from './uuid'
import { xmlRouter } from './xml'

const t = initTRPC.create()

export const appRouter = t.router({
  absoluteRedirect: absoluteRedirectRouter,
  anything: anythingRouter,
  base64: base64Router,
  basicAuth: basicAuthRouter,
  bearer: bearerRouter,
  brotli: brotliRouter,
  bytes: bytesRouter,
  cache: cacheRouter,
  cookies: cookiesRouter,
  deflate: deflateRouter,
  delay: delayRouter,
  delete: deleteRouter,
  deny: denyRouter,
  digestAuth: digestAuthRouter,
  drip: dripRouter,
  encoding: encodingRouter,
  etag: etagRouter,
  get: getRouter,
  gzip: gzipRouter,
  headers: headersRouter,
  hiddenBasicAuth: hiddenBasicAuthRouter,
  html: htmlRouter,
  image: imageRouter,
  ip: ipRouter,
  json: jsonRouter,
  links: linksRouter,
  patch: patchRouter,
  post: postRouter,
  put: putRouter,
  range: rangeRouter,
  redirectTo: redirectToRouter,
  redirect: redirectRouter,
  relativeRedirect: relativeRedirectRouter,
  responseHeaders: responseHeadersRouter,
  robotsTxt: robotsTxtRouter,
  status: statusRouter,
  streamBytes: streamBytesRouter,
  stream: streamRouter,
  userAgent: userAgentRouter,
  uuid: uuidRouter,
  xml: xmlRouter,
})
