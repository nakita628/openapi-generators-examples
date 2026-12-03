import { os } from '@orpc/server'
import * as v from 'valibot'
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
      label: v.optional(LabelSchema),
      type: v.optional(LocationRuleTypeSchema),
      enabled: v.optional(RuleEnabledSchema),
    }),
  )
  .output(
    v.intersect([
      ResponseEnvelopeSchema,
      v.partial(v.object({ results: v.array(LocationRuleSchema) })),
    ]),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      conditions: v.optional(
        v.pipe(
          v.partial(v.object({ from_location: IdSchema, to_location: IdSchema })),
          v.description(
            'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
          ),
        ),
      ),
      enabled: v.optional(RuleEnabledSchema),
      label: v.optional(LabelSchema),
      parameters: v.optional(LocationRuleParametersSchema),
      type: v.optional(LocationRuleTypeSchema),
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
  .input(v.object({ id: v.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
