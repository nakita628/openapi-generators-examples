import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FlowConfigSchema,
  InputFieldsSchema,
  PatchRequestSchema,
  PresentationSchema,
  WebProfileListSchema,
  WebProfileSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1PaymentExperienceWebProfiles: t.procedure.output(WebProfileListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PaymentExperienceWebProfiles: t.procedure
    .input(WebProfileSchema)
    .output(WebProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentExperienceWebProfilesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(WebProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentExperienceWebProfilesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'The web experience profile name. Must be unique for a set of profiles for a merchant.',
          ),
        ),
        temporary: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the profile persists for three hours or permanently. To persist the profile permanently, set to `false`. To persist the profile for three hours, set to `true`.',
            ),
          ),
        ),
        flow_config: v.optional(FlowConfigSchema),
        input_fields: v.optional(InputFieldsSchema),
        presentation: v.optional(PresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentExperienceWebProfilesId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PaymentExperienceWebProfilesId: t.procedure
    .input(v.object({ id: v.string(), body: PatchRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
