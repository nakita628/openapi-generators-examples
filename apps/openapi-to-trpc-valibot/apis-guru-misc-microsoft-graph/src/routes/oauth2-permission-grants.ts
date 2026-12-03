import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema,
  MicrosoftGraphOAuth2PermissionGrantSchema,
} from '../components'

const t = initTRPC.create()

export const oauth2PermissionGrantsRouter = t.router({
  getOauth2PermissionGrants: t.procedure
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
                'clientId',
                'clientId desc',
                'consentType',
                'consentType desc',
                'principalId',
                'principalId desc',
                'resourceId',
                'resourceId desc',
                'scope',
                'scope desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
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
    .output(MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2PermissionGrants: t.procedure
    .input(MicrosoftGraphOAuth2PermissionGrantSchema)
    .output(MicrosoftGraphOAuth2PermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2PermissionGrantsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2PermissionGrantsMicrosoftGraphDelta: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $select: v.pipe(
            v.array(
              v.picklist(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'clientId',
                'clientId desc',
                'consentType',
                'consentType desc',
                'principalId',
                'principalId desc',
                'resourceId',
                'resourceId desc',
                'scope',
                'scope desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BaseDeltaFunctionResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([MicrosoftGraphOAuth2PermissionGrantSchema, v.nullable(v.object({}))]),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(
      v.object({
        'oAuth2PermissionGrant-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'clientId', 'consentType', 'principalId', 'resourceId', 'scope']),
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
    .output(MicrosoftGraphOAuth2PermissionGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(v.object({ 'oAuth2PermissionGrant-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(
      v.object({
        'oAuth2PermissionGrant-id': v.string(),
        body: MicrosoftGraphOAuth2PermissionGrantSchema,
      }),
    )
    .output(MicrosoftGraphOAuth2PermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
