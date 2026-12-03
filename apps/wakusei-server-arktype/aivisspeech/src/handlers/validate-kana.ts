import { os } from '@orpc/server'
import { type } from 'arktype'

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
  .input(type({ text: type('string').describe('判定する対象の文字列') }))
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
