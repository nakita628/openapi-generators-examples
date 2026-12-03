import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphApplicationServicePrincipalSchema,
  MicrosoftGraphApplicationTemplateCollectionResponseSchema,
  MicrosoftGraphApplicationTemplateSchema,
} from '../components'

const t = initTRPC.create()

export const applicationTemplatesRouter = t.router({
  getApplicationTemplates: t.procedure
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
                'categories',
                'categories desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'homePageUrl',
                'homePageUrl desc',
                'logoUrl',
                'logoUrl desc',
                'publisher',
                'publisher desc',
                'supportedProvisioningTypes',
                'supportedProvisioningTypes desc',
                'supportedSingleSignOnModes',
                'supportedSingleSignOnModes desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'categories',
                'description',
                'displayName',
                'homePageUrl',
                'logoUrl',
                'publisher',
                'supportedProvisioningTypes',
                'supportedSingleSignOnModes',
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
    .output(MicrosoftGraphApplicationTemplateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationTemplatesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationTemplatesApplicationTemplateId: t.procedure
    .input(
      v.object({
        'applicationTemplate-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'categories',
                'description',
                'displayName',
                'homePageUrl',
                'logoUrl',
                'publisher',
                'supportedProvisioningTypes',
                'supportedSingleSignOnModes',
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
    .output(MicrosoftGraphApplicationTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationTemplatesApplicationTemplateIdMicrosoftGraphInstantiate: t.procedure
    .input(
      v.object({
        'applicationTemplate-id': v.string(),
        displayName: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.union([MicrosoftGraphApplicationServicePrincipalSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
