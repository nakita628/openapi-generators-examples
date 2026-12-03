import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getAbsoluteRedirectN: oc
    .route({
      method: 'GET',
      path: '/absolute-redirect/{n}',
      tags: ['Redirects'],
      summary: 'Absolutely 302 Redirects n times.',
    })
    .input(
      v.object({
        n: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getAnything: oc.route({
    method: 'GET',
    path: '/anything',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  }),
  postAnything: oc.route({
    method: 'POST',
    path: '/anything',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  }),
  putAnything: oc.route({
    method: 'PUT',
    path: '/anything',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  }),
  deleteAnything: oc.route({
    method: 'DELETE',
    path: '/anything',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  }),
  patchAnything: oc.route({
    method: 'PATCH',
    path: '/anything',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  }),
  getAnythingAnything: oc
    .route({
      method: 'GET',
      path: '/anything/{anything}',
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      successDescription: 'Anything passed in request',
    })
    .input(v.object({ anything: v.string() })),
  postAnythingAnything: oc
    .route({
      method: 'POST',
      path: '/anything/{anything}',
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      successDescription: 'Anything passed in request',
    })
    .input(v.object({ anything: v.string() })),
  putAnythingAnything: oc
    .route({
      method: 'PUT',
      path: '/anything/{anything}',
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      successDescription: 'Anything passed in request',
    })
    .input(v.object({ anything: v.string() })),
  deleteAnythingAnything: oc
    .route({
      method: 'DELETE',
      path: '/anything/{anything}',
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      successDescription: 'Anything passed in request',
    })
    .input(v.object({ anything: v.string() })),
  patchAnythingAnything: oc
    .route({
      method: 'PATCH',
      path: '/anything/{anything}',
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      successDescription: 'Anything passed in request',
    })
    .input(v.object({ anything: v.string() })),
  getBase64Value: oc
    .route({
      method: 'GET',
      path: '/base64/{value}',
      tags: ['Dynamic data'],
      summary: 'Decodes base64url-encoded string.',
      successDescription: 'Decoded base64 content.',
    })
    .input(v.object({ value: v.optional(v.string(), 'SFRUUEJJTiBpcyBhd2Vzb21l') })),
  getBasicAuthUserPasswd: oc
    .route({
      method: 'GET',
      path: '/basic-auth/{user}/{passwd}',
      tags: ['Auth'],
      summary: 'Prompts the user for authorization using HTTP Basic Auth.',
      successDescription: 'Sucessful authentication.',
    })
    .input(v.object({ user: v.string(), passwd: v.string() })),
  getBearer: oc.route({
    method: 'GET',
    path: '/bearer',
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using bearer authentication.',
    successDescription: 'Sucessful authentication.',
  }),
  getBrotli: oc.route({
    method: 'GET',
    path: '/brotli',
    tags: ['Response formats'],
    summary: 'Returns Brotli-encoded data.',
    successDescription: 'Brotli-encoded data.',
  }),
  getBytesN: oc
    .route({
      method: 'GET',
      path: '/bytes/{n}',
      tags: ['Dynamic data'],
      summary: 'Returns n random bytes generated with given seed',
      successDescription: 'Bytes.',
    })
    .input(
      v.object({
        n: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getCache: oc.route({
    method: 'GET',
    path: '/cache',
    tags: ['Response inspection'],
    summary:
      'Returns a 304 if an If-Modified-Since header or If-None-Match is present. Returns the same as a GET otherwise.',
    successDescription: 'Cached response',
  }),
  getCacheValue: oc
    .route({
      method: 'GET',
      path: '/cache/{value}',
      tags: ['Response inspection'],
      summary: 'Sets a Cache-Control header for n seconds.',
      successDescription: 'Cache control set',
    })
    .input(
      v.object({
        value: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getCookies: oc.route({
    method: 'GET',
    path: '/cookies',
    tags: ['Cookies'],
    summary: 'Returns cookie data.',
    successDescription: 'Set cookies.',
  }),
  getCookiesDelete: oc
    .route({
      method: 'GET',
      path: '/cookies/delete',
      tags: ['Cookies'],
      summary: 'Deletes cookie(s) as provided by the query string and redirects to cookie list.',
      successDescription: 'Redirect to cookie list',
    })
    .input(
      v.object({
        freeform: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    ),
  getCookiesSet: oc
    .route({
      method: 'GET',
      path: '/cookies/set',
      tags: ['Cookies'],
      summary: 'Sets cookie(s) as provided by the query string and redirects to cookie list.',
      successDescription: 'Redirect to cookie list',
    })
    .input(
      v.object({
        freeform: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    ),
  getCookiesSetNameValue: oc
    .route({
      method: 'GET',
      path: '/cookies/set/{name}/{value}',
      tags: ['Cookies'],
      summary: 'Sets a cookie and redirects to cookie list.',
      successDescription: 'Set cookies and redirects to cookie list.',
    })
    .input(v.object({ name: v.string(), value: v.string() })),
  getDeflate: oc.route({
    method: 'GET',
    path: '/deflate',
    tags: ['Response formats'],
    summary: 'Returns Deflate-encoded data.',
    successDescription: 'Defalte-encoded data.',
  }),
  getDelayDelay: oc
    .route({
      method: 'GET',
      path: '/delay/{delay}',
      tags: ['Dynamic data'],
      summary: 'Returns a delayed response (max of 10 seconds).',
      successDescription: 'A delayed response.',
    })
    .input(
      v.object({
        delay: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  postDelayDelay: oc
    .route({
      method: 'POST',
      path: '/delay/{delay}',
      tags: ['Dynamic data'],
      summary: 'Returns a delayed response (max of 10 seconds).',
      successDescription: 'A delayed response.',
    })
    .input(
      v.object({
        delay: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  putDelayDelay: oc
    .route({
      method: 'PUT',
      path: '/delay/{delay}',
      tags: ['Dynamic data'],
      summary: 'Returns a delayed response (max of 10 seconds).',
      successDescription: 'A delayed response.',
    })
    .input(
      v.object({
        delay: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  deleteDelayDelay: oc
    .route({
      method: 'DELETE',
      path: '/delay/{delay}',
      tags: ['Dynamic data'],
      summary: 'Returns a delayed response (max of 10 seconds).',
      successDescription: 'A delayed response.',
    })
    .input(
      v.object({
        delay: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDelayDelay: oc
    .route({
      method: 'PATCH',
      path: '/delay/{delay}',
      tags: ['Dynamic data'],
      summary: 'Returns a delayed response (max of 10 seconds).',
      successDescription: 'A delayed response.',
    })
    .input(
      v.object({
        delay: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  deleteDelete: oc.route({
    method: 'DELETE',
    path: '/delete',
    tags: ['HTTP Methods'],
    summary: "The request's DELETE parameters.",
    successDescription: "The request's DELETE parameters.",
  }),
  getDeny: oc.route({
    method: 'GET',
    path: '/deny',
    tags: ['Response formats'],
    summary: 'Returns page denied by robots.txt rules.',
    successDescription: 'Denied message',
  }),
  getDigestAuthQopUserPasswd: oc
    .route({
      method: 'GET',
      path: '/digest-auth/{qop}/{user}/{passwd}',
      tags: ['Auth'],
      summary: 'Prompts the user for authorization using Digest Auth.',
      successDescription: 'Sucessful authentication.',
    })
    .input(v.object({ qop: v.string(), user: v.string(), passwd: v.string() })),
  getDigestAuthQopUserPasswdAlgorithm: oc
    .route({
      method: 'GET',
      path: '/digest-auth/{qop}/{user}/{passwd}/{algorithm}',
      tags: ['Auth'],
      summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
      successDescription: 'Sucessful authentication.',
    })
    .input(
      v.object({
        qop: v.string(),
        user: v.string(),
        passwd: v.string(),
        algorithm: v.optional(v.string(), 'MD5'),
      }),
    ),
  getDigestAuthQopUserPasswdAlgorithmStaleAfter: oc
    .route({
      method: 'GET',
      path: '/digest-auth/{qop}/{user}/{passwd}/{algorithm}/{stale_after}',
      tags: ['Auth'],
      summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
      description: 'allow settings the stale_after argument.\n',
      successDescription: 'Sucessful authentication.',
    })
    .input(
      v.object({
        qop: v.string(),
        user: v.string(),
        passwd: v.string(),
        algorithm: v.optional(v.string(), 'MD5'),
        stale_after: v.optional(v.string(), 'never'),
      }),
    ),
  getDrip: oc
    .route({
      method: 'GET',
      path: '/drip',
      tags: ['Dynamic data'],
      summary: 'Drips data over a duration after an optional initial delay.',
      successDescription: 'A dripped response.',
    })
    .input(
      v.object({
        duration: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '2',
            ),
            v.metadata({ default: 2 }),
          ),
        ),
        numbytes: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '200',
            ),
            v.metadata({ default: 200 }),
          ),
        ),
        delay: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '2',
            ),
            v.metadata({ default: 2 }),
          ),
        ),
      }),
    ),
  getEncodingUtf8: oc.route({
    method: 'GET',
    path: '/encoding/utf8',
    tags: ['Response formats'],
    summary: 'Returns a UTF-8 encoded body.',
    successDescription: 'Encoded UTF-8 content.',
  }),
  getEtagEtag: oc
    .route({
      method: 'GET',
      path: '/etag/{etag}',
      tags: ['Response inspection'],
      summary:
        'Assumes the resource has the given etag and responds to If-None-Match and If-Match headers appropriately.',
      successDescription: 'Normal response',
    })
    .input(v.object({ etag: v.string() })),
  getGet: oc.route({
    method: 'GET',
    path: '/get',
    tags: ['HTTP Methods'],
    summary: "The request's query parameters.",
    successDescription: "The request's query parameters.",
  }),
  getGzip: oc.route({
    method: 'GET',
    path: '/gzip',
    tags: ['Response formats'],
    summary: 'Returns GZip-encoded data.',
    successDescription: 'GZip-encoded data.',
  }),
  getHeaders: oc.route({
    method: 'GET',
    path: '/headers',
    tags: ['Request inspection'],
    summary: "Return the incoming request's HTTP headers.",
    successDescription: "The request's headers.",
  }),
  getHiddenBasicAuthUserPasswd: oc
    .route({
      method: 'GET',
      path: '/hidden-basic-auth/{user}/{passwd}',
      tags: ['Auth'],
      summary: 'Prompts the user for authorization using HTTP Basic Auth.',
      successDescription: 'Sucessful authentication.',
    })
    .input(v.object({ user: v.string(), passwd: v.string() })),
  getHtml: oc.route({
    method: 'GET',
    path: '/html',
    tags: ['Response formats'],
    summary: 'Returns a simple HTML document.',
    successDescription: 'An HTML page.',
  }),
  getImage: oc.route({
    method: 'GET',
    path: '/image',
    tags: ['Images'],
    summary: 'Returns a simple image of the type suggest by the Accept header.',
    successDescription: 'An image.',
  }),
  getImageJpeg: oc.route({
    method: 'GET',
    path: '/image/jpeg',
    tags: ['Images'],
    summary: 'Returns a simple JPEG image.',
    successDescription: 'A JPEG image.',
  }),
  getImagePng: oc.route({
    method: 'GET',
    path: '/image/png',
    tags: ['Images'],
    summary: 'Returns a simple PNG image.',
    successDescription: 'A PNG image.',
  }),
  getImageSvg: oc.route({
    method: 'GET',
    path: '/image/svg',
    tags: ['Images'],
    summary: 'Returns a simple SVG image.',
    successDescription: 'An SVG image.',
  }),
  getImageWebp: oc.route({
    method: 'GET',
    path: '/image/webp',
    tags: ['Images'],
    summary: 'Returns a simple WEBP image.',
    successDescription: 'A WEBP image.',
  }),
  getIp: oc.route({
    method: 'GET',
    path: '/ip',
    tags: ['Request inspection'],
    summary: "Returns the requester's IP Address.",
    successDescription: "The Requester's IP Address.",
  }),
  getJson: oc.route({
    method: 'GET',
    path: '/json',
    tags: ['Response formats'],
    summary: 'Returns a simple JSON document.',
    successDescription: 'An JSON document.',
  }),
  getLinksNOffset: oc
    .route({
      method: 'GET',
      path: '/links/{n}/{offset}',
      tags: ['Dynamic data'],
      summary: 'Generate a page containing n links to other pages which do the same.',
      successDescription: 'HTML links.',
    })
    .input(
      v.object({
        n: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchPatch: oc.route({
    method: 'PATCH',
    path: '/patch',
    tags: ['HTTP Methods'],
    summary: "The request's PATCH parameters.",
    successDescription: "The request's PATCH parameters.",
  }),
  postPost: oc.route({
    method: 'POST',
    path: '/post',
    tags: ['HTTP Methods'],
    summary: "The request's POST parameters.",
    successDescription: "The request's POST parameters.",
  }),
  putPut: oc.route({
    method: 'PUT',
    path: '/put',
    tags: ['HTTP Methods'],
    summary: "The request's PUT parameters.",
    successDescription: "The request's PUT parameters.",
  }),
  getRangeNumbytes: oc
    .route({
      method: 'GET',
      path: '/range/{numbytes}',
      tags: ['Dynamic data'],
      summary: 'Streams n random bytes generated with given seed, at given chunk size per packet.',
      successDescription: 'Bytes.',
    })
    .input(
      v.object({
        numbytes: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getRedirectTo: oc
    .route({
      method: 'GET',
      path: '/redirect-to',
      tags: ['Redirects'],
      summary: '302/3XX Redirects to the given URL.',
    })
    .input(
      v.object({
        url: v.string(),
        status_code: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  postRedirectTo: oc.route({
    method: 'POST',
    path: '/redirect-to',
    tags: ['Redirects'],
    summary: '302/3XX Redirects to the given URL.',
    successStatus: 201,
  }),
  putRedirectTo: oc.route({
    method: 'PUT',
    path: '/redirect-to',
    tags: ['Redirects'],
    summary: '302/3XX Redirects to the given URL.',
  }),
  deleteRedirectTo: oc.route({
    method: 'DELETE',
    path: '/redirect-to',
    tags: ['Redirects'],
    summary: '302/3XX Redirects to the given URL.',
    successStatus: 204,
  }),
  patchRedirectTo: oc.route({
    method: 'PATCH',
    path: '/redirect-to',
    tags: ['Redirects'],
    summary: '302/3XX Redirects to the given URL.',
  }),
  getRedirectN: oc
    .route({
      method: 'GET',
      path: '/redirect/{n}',
      tags: ['Redirects'],
      summary: '302 Redirects n times.',
    })
    .input(
      v.object({
        n: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getRelativeRedirectN: oc
    .route({
      method: 'GET',
      path: '/relative-redirect/{n}',
      tags: ['Redirects'],
      summary: 'Relatively 302 Redirects n times.',
    })
    .input(
      v.object({
        n: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getResponseHeaders: oc
    .route({
      method: 'GET',
      path: '/response-headers',
      tags: ['Response inspection'],
      summary: 'Returns a set of response headers from the query string.',
      successDescription: 'Response headers',
    })
    .input(
      v.object({
        freeform: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    ),
  postResponseHeaders: oc
    .route({
      method: 'POST',
      path: '/response-headers',
      tags: ['Response inspection'],
      summary: 'Returns a set of response headers from the query string.',
      successDescription: 'Response headers',
    })
    .input(
      v.object({
        freeform: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    ),
  getRobotsTxt: oc.route({
    method: 'GET',
    path: '/robots.txt',
    tags: ['Response formats'],
    summary: 'Returns some robots.txt rules.',
    successDescription: 'Robots file',
  }),
  getStatusCodes: oc
    .route({
      method: 'GET',
      path: '/status/{codes}',
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      successDescription: 'Success',
    })
    .input(v.object({ codes: v.string() })),
  postStatusCodes: oc
    .route({
      method: 'POST',
      path: '/status/{codes}',
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      successDescription: 'Success',
    })
    .input(v.object({ codes: v.string() })),
  putStatusCodes: oc
    .route({
      method: 'PUT',
      path: '/status/{codes}',
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      successDescription: 'Success',
    })
    .input(v.object({ codes: v.string() })),
  deleteStatusCodes: oc
    .route({
      method: 'DELETE',
      path: '/status/{codes}',
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      successDescription: 'Success',
    })
    .input(v.object({ codes: v.string() })),
  patchStatusCodes: oc
    .route({
      method: 'PATCH',
      path: '/status/{codes}',
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      successDescription: 'Success',
    })
    .input(v.object({ codes: v.string() })),
  getStreamBytesN: oc
    .route({
      method: 'GET',
      path: '/stream-bytes/{n}',
      tags: ['Dynamic data'],
      summary: 'Streams n random bytes generated with given seed, at given chunk size per packet.',
      successDescription: 'Bytes.',
    })
    .input(
      v.object({
        n: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getStreamN: oc
    .route({
      method: 'GET',
      path: '/stream/{n}',
      tags: ['Dynamic data'],
      summary: 'Stream n JSON responses',
      successDescription: 'Streamed JSON responses.',
    })
    .input(
      v.object({
        n: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getUserAgent: oc.route({
    method: 'GET',
    path: '/user-agent',
    tags: ['Request inspection'],
    summary: "Return the incoming requests's User-Agent header.",
    successDescription: "The request's User-Agent header.",
  }),
  getUuid: oc.route({
    method: 'GET',
    path: '/uuid',
    tags: ['Dynamic data'],
    summary: 'Return a UUID4.',
    successDescription: 'A UUID4.',
  }),
  getXml: oc.route({
    method: 'GET',
    path: '/xml',
    tags: ['Response formats'],
    summary: 'Returns a simple XML document.',
    successDescription: 'An XML document.',
  }),
}
