import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const issueTriggersRouter = t.router({
  getIssueTriggers: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Filter by issue trigger name'),
          ),
          type: v.union([IssueTypeSchema, v.array(IssueTypeSchema)]),
          disabled_at: v.pipe(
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
          order_by: v.pipe(
            v.union([
              v.picklist(['created_at', 'type']),
              v.pipe(v.array(v.picklist(['created_at', 'type'])), v.length(2)),
            ]),
            v.description('Sort key(s)'),
          ),
          dir: v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(v.array(v.picklist(['asc', 'desc'])), v.length(2)),
            ]),
            v.description('Sort direction(s)'),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
            v.description('Result set size'),
          ),
          next: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
          prev: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        }),
      ),
    )
    .output(IssueTriggerPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueTriggers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTriggersId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) }))
    .output(IssueTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueTriggersId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) }))
    .output(DeletedIssueTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggersIdDisable: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) }))
    .output(IssueTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggersIdEnable: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) }))
    .output(IssueTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
