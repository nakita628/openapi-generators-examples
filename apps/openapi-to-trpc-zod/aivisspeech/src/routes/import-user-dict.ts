import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserDictWordForCompatSchema, UserDictWordSchema } from '../components'

const t = initTRPC.create()

export const importUserDictRouter = t.router({
  postImportUserDict: t.procedure
    .input(
      z.object({
        override: z
          .boolean()
          .meta({ description: '重複したエントリがあった場合、上書きするかどうか' }),
        body: z
          .record(z.string(), z.union([UserDictWordSchema, UserDictWordForCompatSchema]))
          .meta({ description: 'インポートするユーザー辞書のデータ' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
