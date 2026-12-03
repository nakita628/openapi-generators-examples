import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          max_results: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ExtensionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensions: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('Information about the extension.'),
          ),
        ),
        Actions: v.pipe(
          v.record(v.string(), ActionListSchema),
          v.description('The actions defined in the extension.'),
        ),
        Parameters: v.optional(
          v.pipe(
            v.record(v.string(), ParameterSchema),
            v.description(
              'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
            ),
          ),
        ),
      }),
    )
    .output(ExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsExtensionIdentifier: t.procedure
    .input(
      v.object({
        ExtensionIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        version_number: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ExtensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtensionsExtensionIdentifier: t.procedure
    .input(
      v.object({
        ExtensionIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        version: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtensionsExtensionIdentifier: t.procedure
    .input(
      v.object({
        ExtensionIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('Information about the extension.'),
          ),
        ),
        Actions: v.optional(
          v.pipe(
            v.record(v.string(), ActionListSchema),
            v.description('The actions defined in the extension.'),
          ),
        ),
        Parameters: v.optional(
          v.pipe(
            v.record(v.string(), ParameterSchema),
            v.description('One or more parameters for the actions called by the extension.'),
          ),
        ),
        VersionNumber: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('The extension version number.')),
        ),
      }),
    )
    .output(ExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
