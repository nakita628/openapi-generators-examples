import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AsyncOperationStatusSchema,
  ClientStringsSchema,
  DeprecatedStringTranslationContentSchema,
  MachineTranslatedStringsSchema,
  OperationStatusSchema,
  TranslationMemoryUnitSchema,
} from '../components'

export const getStrings = os
  .route({
    method: 'GET',
    path: '/strings',
    tags: ['Strings'],
    summary: 'View account strings (translation memory)',
    description:
      'Get a list of all strings and their translations under your account, from all projects. This is your MotaWord translation memory. If you have the related permission, this endpoint will also return strings from your company account.',
    successDescription: 'List of strings in JSON',
  })
  .input(
    type({
      'source_language?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ClientStringsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStrings = os
  .route({
    method: 'POST',
    path: '/strings',
    tags: ['Strings'],
    summary: 'Translate Strings with MT',
    description: 'Deprecated, use instant translation mechanism for continuous projects.',
    deprecated: true,
    successDescription: 'Machine Translated Strings in JSON',
  })
  .input(DeprecatedStringTranslationContentSchema)
  .output(MachineTranslatedStringsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStrings = os
  .route({
    method: 'PUT',
    path: '/strings',
    tags: ['Strings'],
    summary: 'Update string translation',
    description: 'Update the translation of a string from your account strings/translation memory.',
    successDescription: 'Translation updated by adding new translation memory unit',
  })
  .input(TranslationMemoryUnitSchema)
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStringsLanguageCodePackage = os
  .route({
    method: 'POST',
    path: '/strings/{languageCode}/package',
    tags: ['Strings'],
    summary: 'Download account translation memory',
    description:
      'Package and download account translation memory in TMX format. If you have the related permission, this will also download your company translation memory.',
    successDescription: 'Response in TMX or async request',
  })
  .input(
    type({
      languageCode: type('string'),
      'async?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'email?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(AsyncOperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStringsLanguageCodePackageStatus = os
  .route({
    method: 'GET',
    path: '/strings/{languageCode}/package/status',
    tags: ['Strings'],
    summary: 'Check account translation memory packaging status',
    description:
      'Check translation memory packaging status for async packaging requests, using the key returned from strings/package call.',
    successDescription: 'Async operation status. Use the key to query status of this operation.',
  })
  .input(type({ languageCode: type('string'), async_request_key: type('string') }))
  .output(AsyncOperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
