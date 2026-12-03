import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        file: v.optional(v.optional(v.string(), '')),
        x: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '44',
          ),
        ),
        y: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '44',
          ),
        ),
        version: v.optional(v.optional(v.string(), '')),
        mimeFallback: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
}
