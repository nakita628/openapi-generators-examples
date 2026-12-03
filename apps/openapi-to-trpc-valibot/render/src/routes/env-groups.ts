import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddUpdateEnvVarInputSchema,
  EnvGroupMetaSchema,
  EnvGroupPOSTInputSchema,
  EnvGroupSchema,
  EnvVarSchema,
  SecretFileSchema,
} from '../components'

const t = initTRPC.create()

export const envGroupsRouter = t.router({
  getEnvGroups: t.procedure
    .input(
      v.object({
        name: v.optional(v.array(v.string())),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ownerId: v.optional(v.array(v.string())),
        environmentId: v.optional(v.array(v.string())),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(v.array(EnvGroupMetaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvGroups: t.procedure
    .input(EnvGroupPOSTInputSchema)
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvGroupsEnvGroupId: t.procedure
    .input(v.object({ envGroupId: v.string() }))
    .output(EnvGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvGroupsEnvGroupId: t.procedure
    .input(v.object({ envGroupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEnvGroupsEnvGroupId: t.procedure
    .input(v.object({ envGroupId: v.string(), name: v.string() }))
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvGroupsEnvGroupIdServicesServiceId: t.procedure
    .input(v.object({ envGroupId: v.string(), serviceId: v.string() }))
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvGroupsEnvGroupIdServicesServiceId: t.procedure
    .input(v.object({ envGroupId: v.string(), serviceId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvGroupsEnvGroupIdEnvVarsEnvVarKey: t.procedure
    .input(v.object({ envGroupId: v.string(), envVarKey: v.string() }))
    .output(EnvVarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnvGroupsEnvGroupIdEnvVarsEnvVarKey: t.procedure
    .input(
      v.object({ envGroupId: v.string(), envVarKey: v.string(), body: AddUpdateEnvVarInputSchema }),
    )
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKey: t.procedure
    .input(v.object({ envGroupId: v.string(), envVarKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvGroupsEnvGroupIdSecretFilesEnvVarKey: t.procedure
    .input(v.object({ envGroupId: v.string(), envVarKey: v.string() }))
    .output(SecretFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnvGroupsEnvGroupIdSecretFilesEnvVarKey: t.procedure
    .input(
      v.object({ envGroupId: v.string(), envVarKey: v.string(), content: v.optional(v.string()) }),
    )
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKey: t.procedure
    .input(v.object({ envGroupId: v.string(), envVarKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
