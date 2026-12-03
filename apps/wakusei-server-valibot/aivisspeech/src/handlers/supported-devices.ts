import { os } from '@orpc/server'
import * as v from 'valibot'
import { SupportedDevicesInfoSchema } from '../components'

export const getSupportedDevices = os
  .route({
    method: 'GET',
    path: '/supported_devices',
    tags: ['音声合成モデル管理'],
    summary: 'このビルドでサポートされている、音声合成モデルの推論デバイスを取得する',
    description:
      'このビルドでサポートされている、音声合成モデルの推論デバイスを返します。<br>\n通常、下記の値が返されます。true であっても実際に推論デバイスが利用可能とは限りません。\n- Windows: `{"cpu": true, "cuda": false, "dml": true}`\n- macOS: `{"cpu": true, "cuda": false, "dml": false}`\n- Linux: `{"cpu": true, "cuda": true, "dml": false}`',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      core_version: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          ),
        ),
      ),
    }),
  )
  .output(SupportedDevicesInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
