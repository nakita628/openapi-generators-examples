import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getAbsoluteRedirectN: oc
    .route({
      method: 'GET',
      path: '/absolute-redirect/{n}',
      tags: ['Redirects'],
      summary: 'Absolutely 302 Redirects n times.',
    })
    .input(
      z.object({
        n: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .input(z.object({ anything: z.string() })),
  postAnythingAnything: oc
    .route({
      method: 'POST',
      path: '/anything/{anything}',
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      successDescription: 'Anything passed in request',
    })
    .input(z.object({ anything: z.string() })),
  putAnythingAnything: oc
    .route({
      method: 'PUT',
      path: '/anything/{anything}',
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      successDescription: 'Anything passed in request',
    })
    .input(z.object({ anything: z.string() })),
  deleteAnythingAnything: oc
    .route({
      method: 'DELETE',
      path: '/anything/{anything}',
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      successDescription: 'Anything passed in request',
    })
    .input(z.object({ anything: z.string() })),
  patchAnythingAnything: oc
    .route({
      method: 'PATCH',
      path: '/anything/{anything}',
      tags: ['Anything'],
      summary: 'Returns anything passed in request data.',
      successDescription: 'Anything passed in request',
    })
    .input(z.object({ anything: z.string() })),
  getBase64Value: oc
    .route({
      method: 'GET',
      path: '/base64/{value}',
      tags: ['Dynamic data'],
      summary: 'Decodes base64url-encoded string.',
      successDescription: 'Decoded base64 content.',
    })
    .input(z.object({ value: z.string().default('SFRUUEJJTiBpcyBhd2Vzb21l') })),
  getBasicAuthUserPasswd: oc
    .route({
      method: 'GET',
      path: '/basic-auth/{user}/{passwd}',
      tags: ['Auth'],
      summary: 'Prompts the user for authorization using HTTP Basic Auth.',
      successDescription: 'Sucessful authentication.',
    })
    .input(z.object({ user: z.string(), passwd: z.string() })),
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
      z.object({
        n: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        value: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        freeform: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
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
      z.object({
        freeform: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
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
    .input(z.object({ name: z.string(), value: z.string() })),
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
      z.object({
        delay: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        delay: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        delay: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        delay: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        delay: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .input(z.object({ qop: z.string(), user: z.string(), passwd: z.string() })),
  getDigestAuthQopUserPasswdAlgorithm: oc
    .route({
      method: 'GET',
      path: '/digest-auth/{qop}/{user}/{passwd}/{algorithm}',
      tags: ['Auth'],
      summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
      successDescription: 'Sucessful authentication.',
    })
    .input(
      z.object({
        qop: z.string(),
        user: z.string(),
        passwd: z.string(),
        algorithm: z.string().default('MD5'),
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
      z.object({
        qop: z.string(),
        user: z.string(),
        passwd: z.string(),
        algorithm: z.string().default('MD5'),
        stale_after: z.string().default('never'),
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
      z.object({
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(2)
          .exactOptional(),
        numbytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(200)
          .exactOptional(),
        delay: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(2)
          .exactOptional(),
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
    .input(z.object({ etag: z.string() })),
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
    .input(z.object({ user: z.string(), passwd: z.string() })),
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
      z.object({
        n: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        numbytes: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        url: z.string(),
        status_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        n: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        n: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        freeform: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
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
      z.object({
        freeform: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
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
    .input(z.object({ codes: z.string() })),
  postStatusCodes: oc
    .route({
      method: 'POST',
      path: '/status/{codes}',
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      successDescription: 'Success',
    })
    .input(z.object({ codes: z.string() })),
  putStatusCodes: oc
    .route({
      method: 'PUT',
      path: '/status/{codes}',
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      successDescription: 'Success',
    })
    .input(z.object({ codes: z.string() })),
  deleteStatusCodes: oc
    .route({
      method: 'DELETE',
      path: '/status/{codes}',
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      successDescription: 'Success',
    })
    .input(z.object({ codes: z.string() })),
  patchStatusCodes: oc
    .route({
      method: 'PATCH',
      path: '/status/{codes}',
      tags: ['Status codes'],
      summary: 'Return status code or random status code if more than one are given',
      successDescription: 'Success',
    })
    .input(z.object({ codes: z.string() })),
  getStreamBytesN: oc
    .route({
      method: 'GET',
      path: '/stream-bytes/{n}',
      tags: ['Dynamic data'],
      summary: 'Streams n random bytes generated with given seed, at given chunk size per packet.',
      successDescription: 'Bytes.',
    })
    .input(
      z.object({
        n: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        n: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
