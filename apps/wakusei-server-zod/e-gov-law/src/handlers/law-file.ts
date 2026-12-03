import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      law_id_or_num_or_revision_id: z.string(),
      file_type: FileTypeSchema,
      asof: z.iso.date().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
