import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserDictWordForCompatSchema, UserDictWordSchema } from '../components'

const t = initTRPC.create()

export const importUserDictRouter = t.router({
  postImportUserDict: t.procedure
    .input(
      v.object({
        override: v.pipe(
          v.boolean(),
          v.description('重複したエントリがあった場合、上書きするかどうか'),
        ),
        body: v.pipe(
          v.record(v.string(), v.union([UserDictWordSchema, UserDictWordForCompatSchema])),
          v.description('インポートするユーザー辞書のデータ'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
