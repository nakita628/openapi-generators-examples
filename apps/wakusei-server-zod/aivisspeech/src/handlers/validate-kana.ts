import { os } from '@orpc/server'
import * as z from 'zod'

export const postValidateKana = os
  .route({
    method: 'POST',
    path: '/validate_kana',
    tags: ['クエリ作成'],
    summary: 'テキストが AquesTalk 風記法に従っているか判定する',
    description:
      'テキストが AquesTalk 風記法に従っているかどうかを判定します。従っていない場合はエラーが返ります。',
    successDescription: 'Successful Response',
  })
  .input(z.object({ text: z.string().meta({ description: '判定する対象の文字列' }) }))
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
