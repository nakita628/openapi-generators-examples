import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ExtensionAssociationSchema,
  ExtensionAssociationsSchema,
  StringWithLengthBetween1And2048Schema,
  TagValueSchema,
} from '../components'

export const getExtensionassociations = os
  .route({
    method: 'GET',
    path: '/extensionassociations',
    description:
      'Lists all AppConfig extension associations in the account. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
    successDescription: 'Success',
  })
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
      extension_version_number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      next_token: z.string().min(1).max(2048).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ExtensionAssociationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtensionassociations = os
  .route({
    method: 'POST',
    path: '/extensionassociations',
    description:
      'When you create an extension or configure an Amazon Web Services authored extension, you associate the extension with an AppConfig application, environment, or configuration profile. For example, you can choose to run the <code>AppConfig deployment events to Amazon SNS</code> Amazon Web Services authored extension and receive notifications on an Amazon SNS topic anytime a configuration deployment is started for a specific application. Defining which extension to associate with an AppConfig resource is called an <i>extension association</i>. An extension association is a specified relationship between an extension and an AppConfig resource, such as an application or a configuration profile. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
        .meta({ description: 'The ARN of an application, configuration profile, or environment.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtensionassociationsExtensionAssociationId = os
  .route({
    method: 'GET',
    path: '/extensionassociations/{ExtensionAssociationId}',
    description:
      'Returns information about an AppConfig extension association. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
    successDescription: 'Success',
  })
  .input(z.object({ ExtensionAssociationId: z.string().regex(/[a-z0-9]{4,7}/) }))
  .output(ExtensionAssociationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtensionassociationsExtensionAssociationId = os
  .route({
    method: 'DELETE',
    path: '/extensionassociations/{ExtensionAssociationId}',
    description:
      "Deletes an extension association. This action doesn't delete extensions defined in the association.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ ExtensionAssociationId: z.string().regex(/[a-z0-9]{4,7}/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtensionassociationsExtensionAssociationId = os
  .route({
    method: 'PATCH',
    path: '/extensionassociations/{ExtensionAssociationId}',
    description:
      'Updates an association. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
