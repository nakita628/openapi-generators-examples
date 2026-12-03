import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EndpointGetAudiencesIDSchema,
  EndpointGetAudiencesSchema,
  EndpointPostAudiencesIDMembershipsSchema,
} from '../components'

export const getAudiences = os
  .route({
    method: 'GET',
    path: '/audiences',
    tags: ['audiences'],
    description:
      "Fetch all Daniapp audience segments that comprise the current access token's bubble.",
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .default(50),
        )
        .exactOptional(),
    }),
  )
  .output(EndpointGetAudiencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAudiencesID = os
  .route({
    method: 'GET',
    path: '/audiences/{ID}',
    tags: ['audiences'],
    description:
      "Fetch an array of Daniapp audience segments that comprise the current access token's bubble.",
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      ID: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1),
              ),
            )
            .max(100),
        ),
      ),
    }),
  )
  .output(EndpointGetAudiencesIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAudiencesIDMemberships = os
  .route({
    method: 'POST',
    path: '/audiences/{ID}/memberships',
    tags: ['audiences'],
    description:
      "Create a membership record for the OAuth'ed end-user based on the current audience segment/bubble combination.",
    successDescription: 'Valid Response',
  })
  .input(
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      ),
    }),
  )
  .output(EndpointPostAudiencesIDMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
