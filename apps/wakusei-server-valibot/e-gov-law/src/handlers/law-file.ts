import { os } from '@orpc/server'
import * as v from 'valibot'
import { FileTypeSchema } from '../components'

export const getLawFileFileTypeLawIdOrNumOrRevisionId = os
  .route({
    method: 'GET',
    path: '/law_file/{file_type}/{law_id_or_num_or_revision_id}',
    tags: ['laws-api'],
    summary: '法令本文ファイル取得API',
    description:
      '## 概要\n> &nbsp;&nbsp;法令ID（`law_id`）、法令番号（`law_num`）、法令履歴ID（`law_revision_id`）のいずれかと、ファイル種別（`file_type`）を指定必須として、<br>\n> &nbsp;&nbsp;法令本文をダウンロードすることができます。\n',
    successDescription: '200 リクエスト処理、レスポンス処理が正しく行えた時',
  })
  .input(
    v.object({
      law_id_or_num_or_revision_id: v.string(),
      file_type: FileTypeSchema,
      asof: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
