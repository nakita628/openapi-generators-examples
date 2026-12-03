import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRecognizedLicensePlates = os
  .route({
    method: 'GET',
    path: '/recognized_license_plates',
    tags: ['App'],
    summary: 'Get Recognized License Plates',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'split_joined?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
