import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: z.string() }))
    .output(WebProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentExperienceWebProfilesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'The web experience profile name. Must be unique for a set of profiles for a merchant.',
          }),
        temporary: z
          .boolean()
          .meta({
            description:
              'Indicates whether the profile persists for three hours or permanently. To persist the profile permanently, set to `false`. To persist the profile for three hours, set to `true`.',
          })
          .exactOptional(),
        flow_config: FlowConfigSchema.exactOptional(),
        input_fields: InputFieldsSchema.exactOptional(),
        presentation: PresentationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentExperienceWebProfilesId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PaymentExperienceWebProfilesId: t.procedure
    .input(z.object({ id: z.string(), body: PatchRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
