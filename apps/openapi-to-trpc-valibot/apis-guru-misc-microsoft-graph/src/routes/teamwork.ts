import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphItemBodySchema,
  MicrosoftGraphKeyValuePairSchema,
  MicrosoftGraphTeamworkActivityTopicSchema,
  MicrosoftGraphTeamworkNotificationRecipientSchema,
  MicrosoftGraphTeamworkSchema,
  MicrosoftGraphWorkforceIntegrationCollectionResponseSchema,
  MicrosoftGraphWorkforceIntegrationSchema,
} from '../components'

const t = initTRPC.create()

export const teamworkRouter = t.router({
  getTeamwork: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'workforceIntegrations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'workforceIntegrations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphTeamworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamwork: t.procedure
    .input(MicrosoftGraphTeamworkSchema)
    .output(MicrosoftGraphTeamworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamworkMicrosoftGraphSendActivityNotificationToRecipients: t.procedure
    .input(
      v.partial(
        v.object({
          activityType: v.nullable(v.string()),
          chainId: v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          previewText: v.union([MicrosoftGraphItemBodySchema, v.nullable(v.object({}))]),
          recipients: v.array(
            v.union([MicrosoftGraphTeamworkNotificationRecipientSchema, v.nullable(v.object({}))]),
          ),
          teamsAppId: v.nullable(v.string()),
          templateParameters: v.array(
            v.union([MicrosoftGraphKeyValuePairSchema, v.nullable(v.object({}))]),
          ),
          topic: v.union([MicrosoftGraphTeamworkActivityTopicSchema, v.nullable(v.object({}))]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamworkWorkforceIntegrations: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'createdDateTime',
                'createdDateTime desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'apiVersion',
                'apiVersion desc',
                'displayName',
                'displayName desc',
                'encryption',
                'encryption desc',
                'isActive',
                'isActive desc',
                'supportedEntities',
                'supportedEntities desc',
                'url',
                'url desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'apiVersion',
                'displayName',
                'encryption',
                'isActive',
                'supportedEntities',
                'url',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphWorkforceIntegrationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamworkWorkforceIntegrations: t.procedure
    .input(MicrosoftGraphWorkforceIntegrationSchema)
    .output(MicrosoftGraphWorkforceIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamworkWorkforceIntegrationsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamworkWorkforceIntegrationsWorkforceIntegrationId: t.procedure
    .input(
      v.object({
        'workforceIntegration-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'apiVersion',
                'displayName',
                'encryption',
                'isActive',
                'supportedEntities',
                'url',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphWorkforceIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamworkWorkforceIntegrationsWorkforceIntegrationId: t.procedure
    .input(v.object({ 'workforceIntegration-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamworkWorkforceIntegrationsWorkforceIntegrationId: t.procedure
    .input(
      v.object({
        'workforceIntegration-id': v.string(),
        body: MicrosoftGraphWorkforceIntegrationSchema,
      }),
    )
    .output(MicrosoftGraphWorkforceIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
