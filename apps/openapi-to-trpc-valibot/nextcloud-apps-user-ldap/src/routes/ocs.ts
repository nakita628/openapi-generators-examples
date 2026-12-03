import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpAppsUserLdapApiV1Config: t.procedure
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ configID: v.string() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserLdapApiV1ConfigConfigID: t.procedure
    .input(
      v.object({
        configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), ''),
        showPassword: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserLdapApiV1ConfigConfigID: t.procedure
    .input(
      v.object({
        configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), ''),
        configData: v.pipe(v.record(v.string(), v.object({})), v.description('New config')),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsUserLdapApiV1ConfigConfigID: t.procedure
    .input(v.object({ configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), '') }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTest: t.procedure
    .input(v.object({ configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), '') }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ success: v.boolean(), message: v.string() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopy: t.procedure
    .input(v.object({ configID: v.optional(v.pipe(v.string(), v.regex(/^.*$/)), '') }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ configID: v.string() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardAction: t.procedure
    .input(
      v.object({
        configID: v.string(),
        wizardAction: v.string(),
        loginName: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Login name to test for testLoginName action'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            changes: v.record(
              v.string(),
              v.union([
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
                v.string(),
                v.array(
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
                v.array(v.string()),
              ]),
            ),
            options: v.optional(v.record(v.string(), v.array(v.string()))),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1WizardClearMappings: t.procedure
    .input(
      v.object({
        subject: v.pipe(
          v.picklist(['user', 'group']),
          v.description('Whether to clear group or user mappings'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
