import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IdReadOnlySchema,
  IsOnlineSchema,
  RequestCounterSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  SerialNumberSchema,
  SpotGetSchema,
  SpotSetSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

export const getSpots = os
  .route({
    method: 'GET',
    path: '/spots',
    tags: ['spots'],
    summary: 'Get all spots',
    successDescription: 'A JSON object containing a list of spots',
  })
  .input(
    v.object({
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: v.optional(v.string()),
      before: v.optional(v.string()),
      before_id: v.optional(v.string()),
      from: v.optional(v.string()),
      from_id: v.optional(v.string()),
      id_only: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      ),
      limit: v.optional(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      populate: v.optional(v.string()),
      results_only: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      ),
      select: v.optional(v.string()),
      sort: v.optional(v.optional(v.string(), '-id')),
      until: v.optional(v.string()),
      until_id: v.optional(v.string()),
      timeout_s: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      id: v.optional(IdReadOnlySchema),
      time_created: v.optional(TimeCreatedSchema),
      time_updated: v.optional(TimeUpdatedSchema),
      is_online: v.optional(IsOnlineSchema),
      request_counter: v.optional(RequestCounterSchema),
      serial_number: v.optional(SerialNumberSchema),
    }),
  )
  .output(
    v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(SpotGetSchema) }))]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpotsId = os
  .route({
    method: 'GET',
    path: '/spots/{id}',
    tags: ['spots'],
    summary: 'Get spot',
    successDescription: 'A JSON object containing the spot',
  })
  .input(v.object({ id: v.string() }))
  .output(SpotGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpotsId = os
  .route({
    method: 'PUT',
    path: '/spots/{id}',
    tags: ['spots'],
    summary: 'Update existing spot',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(v.object({ id: v.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpotsIdSets = os
  .route({
    method: 'GET',
    path: '/spots/{id}/sets',
    tags: ['spots'],
    summary: 'Get spotsets',
    successDescription: 'A JSON object containing the spotset',
  })
  .input(v.object({ id: v.string() }))
  .output(SpotSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpotsIdSets = os
  .route({
    method: 'POST',
    path: '/spots/{id}/sets',
    tags: ['spots'],
    summary: 'Create spotset',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(v.object({ id: v.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpotsIdSetsSetId = os
  .route({
    method: 'GET',
    path: '/spots/{id}/sets/{setId}',
    tags: ['spots'],
    summary: 'Get spotset',
    successDescription: 'A JSON object containing the spotset',
  })
  .input(v.object({ id: v.string(), setId: v.string() }))
  .output(SpotSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpotsIdSetsSetId = os
  .route({
    method: 'PUT',
    path: '/spots/{id}/sets/{setId}',
    tags: ['spots'],
    summary: 'Update existing spotset',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    v.object({
      id: v.string(),
      setId: v.string(),
      delete: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
          ),
        ),
      ),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
