import { os } from '@orpc/server'
import * as v from 'valibot'

export const postImportUserDict = os
  .route({
    method: 'POST',
    path: '/import_user_dict',
    tags: ['ユーザー辞書'],
    summary: 'ユーザー辞書をインポートする',
    description:
      '指定されたユーザー辞書をインポートします。<br>\n従来の API と互換性のある `UserDictWordForCompat` と、AivisSpeech Engine 1.1.0 以降で利用可能な `UserDictWord` の両方の型に対応しています。<br>\n`?override=true` を指定すると、UUID が重複したエントリはインポートしたデータで上書きされます。',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      override: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('重複したエントリがあった場合、上書きするかどうか'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
