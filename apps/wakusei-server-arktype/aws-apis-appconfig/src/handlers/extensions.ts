import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ActionListSchema,
  ExtensionSchema,
  ExtensionsSchema,
  ParameterSchema,
  TagValueSchema,
} from '../components'

export const getExtensions = os
  .route({
    method: 'GET',
    path: '/extensions',
    description:
      'Lists all custom and Amazon Web Services authored AppConfig extensions in the account. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'next_token?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ExtensionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtensions = os
  .route({
    method: 'POST',
    path: '/extensions',
    description:
      '<p>Creates an AppConfig extension. An extension augments your ability to inject logic or behavior at different points during the AppConfig workflow of creating or deploying a configuration.</p> <p>You can create your own extensions or use the Amazon Web Services authored extensions provided by AppConfig. For most use cases, to create your own extension, you must create an Lambda function to perform any computation and processing defined in the extension. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.</p>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
        ),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Information about the extension.'),
      Actions: type({ '[string]': ActionListSchema }).describe(
        'The actions defined in the extension.',
      ),
      'Parameters?': type({ '[string]': ParameterSchema }).describe(
        'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
      ),
    }),
  )
  .output(ExtensionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtensionsExtensionIdentifier = os
  .route({
    method: 'GET',
    path: '/extensions/{ExtensionIdentifier}',
    description: 'Returns information about an AppConfig extension.',
    successDescription: 'Success',
  })
  .input(
    type({
      ExtensionIdentifier: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'version_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ExtensionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtensionsExtensionIdentifier = os
  .route({
    method: 'DELETE',
    path: '/extensions/{ExtensionIdentifier}',
    description:
      'Deletes an AppConfig extension. You must delete all associations to an extension before you delete the extension.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      ExtensionIdentifier: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtensionsExtensionIdentifier = os
  .route({
    method: 'PATCH',
    path: '/extensions/{ExtensionIdentifier}',
    description:
      'Updates an AppConfig extension. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      ExtensionIdentifier: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Information about the extension.'),
      'Actions?': type({ '[string]': ActionListSchema }).describe(
        'The actions defined in the extension.',
      ),
      'Parameters?': type({ '[string]': ParameterSchema }).describe(
        'One or more parameters for the actions called by the extension.',
      ),
      'VersionNumber?': type('number.integer').describe('The extension version number.'),
    }),
  )
  .output(ExtensionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
