import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'resource_identifier?': type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'extension_identifier?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'extension_version_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'next_token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      ExtensionIdentifier: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The name, the ID, or the Amazon Resource Name (ARN) of the extension.'),
      'ExtensionVersionNumber?': type('number.integer').describe(
        'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
      ),
      ResourceIdentifier: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of an application, configuration profile, or environment.'),
      'Parameters?': type({ '[string]': StringWithLengthBetween1And2048Schema }).describe(
        'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
      ),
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
  .input(type({ ExtensionAssociationId: type('string').and(/[a-z0-9]{4,7}/) }))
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
  .input(type({ ExtensionAssociationId: type('string').and(/[a-z0-9]{4,7}/) }))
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
    type({
      ExtensionAssociationId: type('string').and(/[a-z0-9]{4,7}/),
      'Parameters?': type({ '[string]': StringWithLengthBetween1And2048Schema }).describe(
        'The parameter names and values defined in the extension.',
      ),
    }),
  )
  .output(ExtensionAssociationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
