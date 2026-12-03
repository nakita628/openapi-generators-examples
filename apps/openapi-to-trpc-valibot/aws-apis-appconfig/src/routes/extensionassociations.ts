import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          resource_identifier: v.pipe(
            v.string(),
            v.regex(
              /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(2048),
          ),
          extension_identifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          extension_version_number: v.pipe(v.number(), v.integer()),
          max_results: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ExtensionAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensionassociations: t.procedure
    .input(
      v.object({
        ExtensionIdentifier: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The name, the ID, or the Amazon Resource Name (ARN) of the extension.'),
        ),
        ExtensionVersionNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
            ),
          ),
        ),
        ResourceIdentifier: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The ARN of an application, configuration profile, or environment.'),
        ),
        Parameters: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And2048Schema),
            v.description(
              'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
            ),
          ),
        ),
      }),
    )
    .output(ExtensionAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionassociationsExtensionAssociationId: t.procedure
    .input(v.object({ ExtensionAssociationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }))
    .output(ExtensionAssociationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtensionassociationsExtensionAssociationId: t.procedure
    .input(v.object({ ExtensionAssociationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtensionassociationsExtensionAssociationId: t.procedure
    .input(
      v.object({
        ExtensionAssociationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        Parameters: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And2048Schema),
            v.description('The parameter names and values defined in the extension.'),
          ),
        ),
      }),
    )
    .output(ExtensionAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
