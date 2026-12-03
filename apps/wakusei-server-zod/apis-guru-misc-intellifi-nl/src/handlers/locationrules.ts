import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  IdSchema,
  LabelSchema,
  LocationRuleParametersSchema,
  LocationRuleSchema,
  LocationRuleTypeSchema,
  LocationRuleUpdateSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  RuleEnabledSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

export const getLocationrules = os
  .route({
    method: 'GET',
    path: '/locationrules',
    tags: ['locationrules'],
    summary: 'Get all location rules',
    successDescription: 'A JSON object containing a list of location rules',
  })
  .input(
    z.object({
      after: z.iso.datetime({ offset: true }).exactOptional(),
      after_id: z.string().exactOptional(),
      before: z.string().exactOptional(),
      before_id: z.string().exactOptional(),
      from: z.string().exactOptional(),
      from_id: z.string().exactOptional(),
      id_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      populate: z.string().exactOptional(),
      results_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      select: z.string().exactOptional(),
      sort: z.string().default('-id').exactOptional(),
      until: z.string().exactOptional(),
      until_id: z.string().exactOptional(),
      timeout_s: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      id: IdReadOnlySchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      label: LabelSchema.exactOptional(),
      type: LocationRuleTypeSchema.exactOptional(),
      enabled: RuleEnabledSchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(LocationRuleSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationrules = os
  .route({
    method: 'POST',
    path: '/locationrules',
    tags: ['locationrules'],
    summary: 'Create location rule',
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(LocationRuleUpdateSchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationrulesId = os
  .route({
    method: 'GET',
    path: '/locationrules/{id}',
    tags: ['locationrules'],
    summary: 'Get location rule',
    successDescription: 'A JSON object containing the location rule',
  })
  .input(z.object({ id: z.string() }))
  .output(LocationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLocationrulesId = os
  .route({
    method: 'PUT',
    path: '/locationrules/{id}',
    tags: ['locationrules'],
    summary: 'Update existing location rule',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    z.object({
      id: z.string(),
      conditions: z
        .object({ from_location: IdSchema.exactOptional(), to_location: IdSchema.exactOptional() })
        .meta({
          description:
            'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
        })
        .exactOptional(),
      enabled: RuleEnabledSchema.exactOptional(),
      label: LabelSchema.exactOptional(),
      parameters: LocationRuleParametersSchema.exactOptional(),
      type: LocationRuleTypeSchema.exactOptional(),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLocationrulesId = os
  .route({
    method: 'DELETE',
    path: '/locationrules/{id}',
    tags: ['locationrules'],
    summary: 'Delete location rule',
    successDescription: 'A JSON object containing the deleted resource',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
