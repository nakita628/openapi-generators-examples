import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeletedIssueTriggerResponseSchema,
  IssueTriggerBackpressureConfigsSchema,
  IssueTriggerChannelsSchema,
  IssueTriggerDeliveryConfigsSchema,
  IssueTriggerPaginatedResultSchema,
  IssueTriggerSchema,
  IssueTriggerTransformationConfigsSchema,
  IssueTypeSchema,
  OperatorsSchema,
} from '../components'

export const getIssueTriggers = os
  .route({
    method: 'GET',
    path: '/issue-triggers',
    tags: ['Issue Triggers'],
    summary: 'Get issue triggers',
    successDescription: 'List of issue triggers',
  })
  .input(
    type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Filter by issue trigger name'),
      'type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          IssueTypeSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(IssueTypeSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'disabled_at?': type(
        type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      )
        .or(OperatorsSchema)
        .describe('Date when the issue trigger was disabled'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at' | 'type'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'created_at' | 'type'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    }),
  )
  .output(IssueTriggerPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIssueTriggers = os
  .route({
    method: 'POST',
    path: '/issue-triggers',
    tags: ['Issue Triggers'],
    summary: 'Create an issue trigger',
    successDescription: 'A single issue trigger',
  })
  .input(
    type({
      type: IssueTypeSchema,
      'configs?': type(
        type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
      )
        .or(IssueTriggerBackpressureConfigsSchema)
        .describe('Configuration object for the specific issue type selected'),
      channels: IssueTriggerChannelsSchema,
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Optional unique name to use as reference when using the API'),
      '+': 'reject',
    }),
  )
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIssueTriggers = os
  .route({
    method: 'PUT',
    path: '/issue-triggers',
    tags: ['Issue Triggers'],
    summary: 'Create or update an issue trigger',
    successDescription: 'A single issue trigger',
  })
  .input(
    type({
      type: IssueTypeSchema,
      'configs?': type(
        type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
      )
        .or(IssueTriggerBackpressureConfigsSchema)
        .describe('Configuration object for the specific issue type selected'),
      channels: IssueTriggerChannelsSchema,
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Required unique name to use as reference when using the API'),
      '+': 'reject',
    }),
  )
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssueTriggersId = os
  .route({
    method: 'GET',
    path: '/issue-triggers/{id}',
    tags: ['Issue Triggers'],
    summary: 'Get a single issue trigger',
    successDescription: 'A single issue trigger',
  })
  .input(type({ id: type('string').describe('Issue trigger ID') }))
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIssueTriggersId = os
  .route({
    method: 'PUT',
    path: '/issue-triggers/{id}',
    tags: ['Issue Triggers'],
    summary: 'Update an issue trigger',
    successDescription: 'A single issue trigger',
  })
  .input(
    type({
      id: type('string').describe('Issue trigger ID'),
      'configs?': type(
        type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
      )
        .or(IssueTriggerBackpressureConfigsSchema)
        .describe('Configuration object for the specific issue type selected'),
      'channels?': IssueTriggerChannelsSchema,
      'disabled_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Date when the issue trigger was disabled'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Optional unique name to use as reference when using the API'),
    }),
  )
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIssueTriggersId = os
  .route({
    method: 'DELETE',
    path: '/issue-triggers/{id}',
    tags: ['Issue Triggers'],
    summary: 'Delete an issue trigger',
    successDescription: "An object with deleted issue trigger's id",
  })
  .input(type({ id: type('string').describe('Issue trigger ID') }))
  .output(DeletedIssueTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIssueTriggersIdDisable = os
  .route({
    method: 'PUT',
    path: '/issue-triggers/{id}/disable',
    tags: ['Issue Triggers'],
    summary: 'Disable an issue trigger',
    successDescription: 'A single issue trigger',
  })
  .input(type({ id: type('string').describe('Issue trigger ID') }))
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIssueTriggersIdEnable = os
  .route({
    method: 'PUT',
    path: '/issue-triggers/{id}/enable',
    tags: ['Issue Triggers'],
    summary: 'Enable an issue trigger',
    successDescription: 'A single issue trigger',
  })
  .input(type({ id: type('string').describe('Issue trigger ID') }))
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
