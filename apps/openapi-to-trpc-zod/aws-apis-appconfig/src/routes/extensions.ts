import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActionListSchema,
  ExtensionSchema,
  ExtensionsSchema,
  ParameterSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const extensionsRouter = t.router({
  getExtensions: t.procedure
    .input(
      z.object({
        max_results: z.int().min(1).max(50).exactOptional(),
        next_token: z.string().min(1).max(2048).exactOptional(),
        name: z.string().min(1).max(64).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ExtensionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensions: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
          }),
        Description: z
          .string()
          .min(0)
          .max(1024)
          .meta({ description: 'Information about the extension.' })
          .exactOptional(),
        Actions: z
          .record(z.string(), ActionListSchema)
          .meta({ description: 'The actions defined in the extension.' }),
        Parameters: z
          .record(z.string(), ParameterSchema)
          .meta({
            description:
              'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
          })
          .exactOptional(),
      }),
    )
    .output(ExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsExtensionIdentifier: t.procedure
    .input(
      z.object({
        ExtensionIdentifier: z.string().min(1).max(2048),
        version_number: z.int().exactOptional(),
      }),
    )
    .output(ExtensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtensionsExtensionIdentifier: t.procedure
    .input(
      z.object({
        ExtensionIdentifier: z.string().min(1).max(2048),
        version: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtensionsExtensionIdentifier: t.procedure
    .input(
      z.object({
        ExtensionIdentifier: z.string().min(1).max(2048),
        Description: z
          .string()
          .min(0)
          .max(1024)
          .meta({ description: 'Information about the extension.' })
          .exactOptional(),
        Actions: z
          .record(z.string(), ActionListSchema)
          .meta({ description: 'The actions defined in the extension.' })
          .exactOptional(),
        Parameters: z
          .record(z.string(), ParameterSchema)
          .meta({ description: 'One or more parameters for the actions called by the extension.' })
          .exactOptional(),
        VersionNumber: z
          .int()
          .meta({ description: 'The extension version number.' })
          .exactOptional(),
      }),
    )
    .output(ExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
