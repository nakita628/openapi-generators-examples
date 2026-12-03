import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ExtensionAssociationSchema,
  ExtensionAssociationsSchema,
  StringWithLengthBetween1And2048Schema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const extensionassociationsRouter = t.router({
  getExtensionassociations: t.procedure
    .input(
      z.object({
        resource_identifier: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          )
          .min(20)
          .max(2048)
          .exactOptional(),
        extension_identifier: z.string().min(1).max(2048).exactOptional(),
        extension_version_number: z.int().exactOptional(),
        max_results: z.int().min(1).max(50).exactOptional(),
        next_token: z.string().min(1).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ExtensionAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensionassociations: t.procedure
    .input(
      z.object({
        ExtensionIdentifier: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description: 'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
          }),
        ExtensionVersionNumber: z
          .int()
          .meta({
            description:
              'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
          })
          .exactOptional(),
        ResourceIdentifier: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description: 'The ARN of an application, configuration profile, or environment.',
          }),
        Parameters: z
          .record(z.string(), StringWithLengthBetween1And2048Schema)
          .meta({
            description:
              'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
          })
          .exactOptional(),
      }),
    )
    .output(ExtensionAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionassociationsExtensionAssociationId: t.procedure
    .input(z.object({ ExtensionAssociationId: z.string().regex(/[a-z0-9]{4,7}/) }))
    .output(ExtensionAssociationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtensionassociationsExtensionAssociationId: t.procedure
    .input(z.object({ ExtensionAssociationId: z.string().regex(/[a-z0-9]{4,7}/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtensionassociationsExtensionAssociationId: t.procedure
    .input(
      z.object({
        ExtensionAssociationId: z.string().regex(/[a-z0-9]{4,7}/),
        Parameters: z
          .record(z.string(), StringWithLengthBetween1And2048Schema)
          .meta({ description: 'The parameter names and values defined in the extension.' })
          .exactOptional(),
      }),
    )
    .output(ExtensionAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
