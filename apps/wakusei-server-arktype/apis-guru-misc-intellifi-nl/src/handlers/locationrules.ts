import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': type('string'),
      'before?': type('string'),
      'before_id?': type('string'),
      'from?': type('string'),
      'from_id?': type('string'),
      'id_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': type('string'),
      'results_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'select?': type('string'),
      'sort?': type('string'),
      'until?': type('string'),
      'until_id?': type('string'),
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'label?': LabelSchema,
      'type?': LocationRuleTypeSchema,
      'enabled?': RuleEnabledSchema,
    }),
  )
  .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(LocationRuleSchema).array() })))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'conditions?': type({ 'from_location?': IdSchema, 'to_location?': IdSchema }).describe(
        'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
      ),
      'enabled?': RuleEnabledSchema,
      'label?': LabelSchema,
      'parameters?': LocationRuleParametersSchema,
      'type?': LocationRuleTypeSchema,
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
  .input(type({ id: type('string') }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
