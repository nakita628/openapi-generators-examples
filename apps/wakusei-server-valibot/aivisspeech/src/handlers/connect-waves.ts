import { os } from '@orpc/server'
import * as v from 'valibot'

export const postConnectWaves = os
  .route({
    method: 'POST',
    path: '/connect_waves',
    tags: ['音声合成'],
    summary: 'Base64 エンコードされた複数の WAV データを一つに結合する',
    description: 'Base64 エンコードされた WAV データを一つに結合し、WAV ファイルで返します。',
    successDescription: 'Successful Response',
  })
  .input(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
