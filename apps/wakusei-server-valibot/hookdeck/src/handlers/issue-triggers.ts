import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Filter by issue trigger name'),
        ),
      ),
      type: v.optional(
        v.union([
          IssueTypeSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(IssueTypeSchema),
          ),
        ]),
      ),
      disabled_at: v.optional(
        v.pipe(
          v.union([
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            OperatorsSchema,
          ]),
          v.description('Date when the issue trigger was disabled'),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.union([
            v.picklist(['created_at', 'type']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['created_at', 'type'])),
              v.length(2),
            ),
          ]),
          v.description('Sort key(s)'),
        ),
      ),
      dir: v.optional(
        v.pipe(
          v.union([
            v.picklist(['asc', 'desc']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['asc', 'desc'])),
              v.length(2),
            ),
          ]),
          v.description('Sort direction(s)'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(255),
          ),
          v.description('Result set size'),
        ),
      ),
      next: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the next set of results'),
        ),
      ),
      prev: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the previous set of results'),
        ),
      ),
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
    v.strictObject({
      type: IssueTypeSchema,
      configs: v.optional(
        v.pipe(
          v.union([
            IssueTriggerDeliveryConfigsSchema,
            IssueTriggerTransformationConfigsSchema,
            IssueTriggerBackpressureConfigsSchema,
          ]),
          v.description('Configuration object for the specific issue type selected'),
        ),
      ),
      channels: IssueTriggerChannelsSchema,
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('Optional unique name to use as reference when using the API'),
        ),
      ),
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
    v.strictObject({
      type: IssueTypeSchema,
      configs: v.optional(
        v.pipe(
          v.union([
            IssueTriggerDeliveryConfigsSchema,
            IssueTriggerTransformationConfigsSchema,
            IssueTriggerBackpressureConfigsSchema,
          ]),
          v.description('Configuration object for the specific issue type selected'),
        ),
      ),
      channels: IssueTriggerChannelsSchema,
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Required unique name to use as reference when using the API'),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) }))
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
    v.object({
      id: v.pipe(v.string(), v.description('Issue trigger ID')),
      configs: v.optional(
        v.pipe(
          v.union([
            IssueTriggerDeliveryConfigsSchema,
            IssueTriggerTransformationConfigsSchema,
            IssueTriggerBackpressureConfigsSchema,
          ]),
          v.description('Configuration object for the specific issue type selected'),
        ),
      ),
      channels: v.optional(IssueTriggerChannelsSchema),
      disabled_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Date when the issue trigger was disabled'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('Optional unique name to use as reference when using the API'),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) }))
  .output(IssueTriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
