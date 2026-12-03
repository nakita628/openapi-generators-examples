import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ text: v.pipe(v.string(), v.description('判定する対象の文字列')) }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
