import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postBulkMd5: oc.route({
    method: 'POST',
    path: '/bulk/md5',
    tags: ['default'],
    description: "Bulk search of MD5 hashes in a JSON array with the key 'hashes'.",
    successDescription: 'Success',
  }),
  postBulkSha1: oc.route({
    method: 'POST',
    path: '/bulk/sha1',
    tags: ['default'],
    description: "Bulk search of SHA1 hashes in a JSON array with the 'hashes'.",
    successDescription: 'Success',
  }),
  getChildrenSha1CountCursor: oc
    .route({
      method: 'GET',
      path: '/children/{sha1}/{count}/{cursor}',
      tags: ['default'],
      description:
        'Return children from a given SHA1.  A number of element to return and an offset must be given. If not set it will be the 100 first elements. A cursor must be given to paginate over. The starting cursor is 0.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        sha1: v.string(),
        count: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cursor: v.string(),
      }),
    ),
  getInfo: oc.route({
    method: 'GET',
    path: '/info',
    tags: ['default'],
    description: 'Info about the hashlookup database',
    successDescription: 'Success',
  }),
  getLookupMd5Md5: oc
    .route({
      method: 'GET',
      path: '/lookup/md5/{md5}',
      tags: ['default'],
      description: 'Lookup MD5.',
      successDescription: 'Success',
    })
    .input(v.object({ md5: v.string() })),
  getLookupSha1Sha1: oc
    .route({
      method: 'GET',
      path: '/lookup/sha1/{sha1}',
      tags: ['default'],
      description: 'Lookup SHA-1.',
      successDescription: 'Success',
    })
    .input(v.object({ sha1: v.string() })),
  getLookupSha256Sha256: oc
    .route({
      method: 'GET',
      path: '/lookup/sha256/{sha256}',
      tags: ['default'],
      description: 'Lookup SHA-256.',
      successDescription: 'Success',
    })
    .input(v.object({ sha256: v.string() })),
  getParentsSha1CountCursor: oc
    .route({
      method: 'GET',
      path: '/parents/{sha1}/{count}/{cursor}',
      tags: ['default'],
      description:
        'Return parents from a given SHA1. A number of element to return and an offset must be given. If not set it will be the 100 first elements. A cursor must be given to paginate over. The starting cursor is 0.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        sha1: v.string(),
        count: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cursor: v.string(),
      }),
    ),
  getSessionCreateName: oc
    .route({
      method: 'GET',
      path: '/session/create/{name}',
      tags: ['default'],
      description:
        'Create a session key to keep search context. The session is attached to a name. After the session is created, the header `hashlookup_session` can be set to the session name.',
      successDescription: 'Success',
    })
    .input(v.object({ name: v.string() })),
  getSessionGetName: oc
    .route({
      method: 'GET',
      path: '/session/get/{name}',
      tags: ['default'],
      description: 'Return set of matching and non-matching hashes from a session.',
      successDescription: 'Success',
    })
    .input(v.object({ name: v.string() })),
  getStatsTop: oc.route({
    method: 'GET',
    path: '/stats/top',
    tags: ['default'],
    description: 'Return the top 100 of most queried values.',
    successDescription: 'Success',
  }),
}
