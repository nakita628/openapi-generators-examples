import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLogsService = os
  .route({
    method: 'GET',
    path: '/logs/{service}',
    tags: ['App', 'Logs'],
    summary: 'Logs',
    description:
      '**Access:** Admin role required.\n\nGet logs for the requested service (frigate/nginx/go2rtc)',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      service: type("'frigate' | 'nginx' | 'go2rtc'"),
      'download?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'stream?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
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
      'start?': type('unknown').pipe(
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
      'end?': type('unknown').pipe(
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
