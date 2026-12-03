import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getIndexPhpAppsFilesVersionsPreview: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/files_versions/preview',
      tags: ['preview'],
      summary: 'Get the preview for a file version',
      successDescription: 'Preview returned',
    })
    .input(
      type({
        'file?': type('string'),
        'x?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'y?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'version?': type('string'),
        'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
}
