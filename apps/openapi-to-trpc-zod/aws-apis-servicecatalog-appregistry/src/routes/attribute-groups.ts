import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateAttributeGroupResponseSchema,
  DeleteAttributeGroupResponseSchema,
  GetAttributeGroupResponseSchema,
  ListAttributeGroupsResponseSchema,
  TagValueSchema,
  UpdateAttributeGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const attributeGroupsRouter = t.router({
  getAttributeGroups: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(2024)
          .exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListAttributeGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributeGroups: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/[-.\w]+/)
          .min(1)
          .max(256)
          .meta({ description: 'The name of the attribute group.' }),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'The description of the attribute group that the user provides.' })
          .exactOptional(),
        attributes: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(8000)
          .meta({
            description:
              'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description: 'Key-value pairs you can use to associate with the attribute group.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
          .min(1)
          .max(128)
          .meta({
            description:
              'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
          }),
      }),
    )
    .output(CreateAttributeGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributeGroupsAttributeGroup: t.procedure
    .input(
      z.object({
        attributeGroup: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
          )
          .min(1)
          .max(512),
      }),
    )
    .output(GetAttributeGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttributeGroupsAttributeGroup: t.procedure
    .input(
      z.object({
        attributeGroup: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
          )
          .min(1)
          .max(512),
      }),
    )
    .output(DeleteAttributeGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAttributeGroupsAttributeGroup: t.procedure
    .input(
      z.object({
        attributeGroup: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
          )
          .min(1)
          .max(512),
        name: z
          .string()
          .regex(/[-.\w]+/)
          .min(1)
          .max(256)
          .meta({
            description:
              'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.',
          })
          .exactOptional(),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'The description of the attribute group that the user provides.' })
          .exactOptional(),
        attributes: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(8000)
          .meta({
            description:
              'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateAttributeGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
