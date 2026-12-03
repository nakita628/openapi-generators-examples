import { os } from '@orpc/server'
import * as z from 'zod'

export const getIdApi = os
  .route({ method: 'GET', path: '/{id}/api', tags: ['Newznab'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      t: z.string().exactOptional(),
      q: z.string().exactOptional(),
      cat: z.string().exactOptional(),
      imdbid: z.string().exactOptional(),
      tmdbid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      extended: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      minage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      minsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      maxsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      rid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      tvmazeid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      traktid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      tvdbid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      doubanid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      season: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      ep: z.string().exactOptional(),
      album: z.string().exactOptional(),
      artist: z.string().exactOptional(),
      label: z.string().exactOptional(),
      track: z.string().exactOptional(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      genre: z.string().exactOptional(),
      author: z.string().exactOptional(),
      title: z.string().exactOptional(),
      publisher: z.string().exactOptional(),
      configured: z.string().exactOptional(),
      source: z.string().exactOptional(),
      host: z.string().exactOptional(),
      server: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdDownload = os
  .route({ method: 'GET', path: '/{id}/download', tags: ['Newznab'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      link: z.string().exactOptional(),
      file: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get = os
  .route({ method: 'GET', path: '/', tags: ['StaticResource'] })
  .input(z.object({ path: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPath = os
  .route({ method: 'GET', path: '/{path}', tags: ['StaticResource'] })
  .input(z.object({ path: z.string().regex(/^(?!api\/).*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
