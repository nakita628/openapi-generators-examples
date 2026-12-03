import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getV1PaymentExperienceWebProfiles: t.procedure
    .output(Schema.toStandardSchemaV1(WebProfileListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentExperienceWebProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(WebProfileSchema))
    .output(Schema.toStandardSchemaV1(WebProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentExperienceWebProfilesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentExperienceWebProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'The web experience profile name. Must be unique for a set of profiles for a merchant.',
          }),
          temporary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether the profile persists for three hours or permanently. To persist the profile permanently, set to `false`. To persist the profile for three hours, set to `true`.',
            }),
          ),
          flow_config: Schema.optionalKey(FlowConfigSchema),
          input_fields: Schema.optionalKey(InputFieldsSchema),
          presentation: Schema.optionalKey(PresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentExperienceWebProfilesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PaymentExperienceWebProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, body: PatchRequestSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
