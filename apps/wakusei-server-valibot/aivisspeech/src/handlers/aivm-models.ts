import { os } from '@orpc/server'
import * as v from 'valibot'
import { AivmInfoSchema } from '../components'

export const getAivmModels = os
  .route({
    method: 'GET',
    path: '/aivm_models',
    tags: ['音声合成モデル管理'],
    summary: 'インストール済みのすべての音声合成モデルの情報を取得する',
    description: 'インストール済みのすべての音声合成モデルの情報を返します。',
    successDescription: 'インストール済みのすべての音声合成モデルの情報',
  })
  .output(v.record(v.string(), AivmInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAivmModelsInstall = os
  .route({
    method: 'POST',
    path: '/aivm_models/install',
    tags: ['音声合成モデル管理'],
    summary: '音声合成モデルをインストールする',
    description:
      '音声合成モデルをインストールします。<br>\nファイルからインストールする場合は `file` を指定してください。<br>\nURL からインストールする場合は `url` を指定してください。',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAivmModelsAivmModelUuid = os
  .route({
    method: 'GET',
    path: '/aivm_models/{aivm_model_uuid}',
    tags: ['音声合成モデル管理'],
    summary: '指定された音声合成モデルの情報を取得する',
    description: '指定された音声合成モデルの情報を取得します。',
    successDescription: '指定された音声合成モデルの情報',
  })
  .input(
    v.object({
      aivm_model_uuid: v.pipe(
        v.string(),
        v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
      ),
    }),
  )
  .output(AivmInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAivmModelsAivmModelUuidLoad = os
  .route({
    method: 'POST',
    path: '/aivm_models/{aivm_model_uuid}/load',
    tags: ['音声合成モデル管理'],
    summary: '指定された音声合成モデルをロードする',
    description:
      '指定された音声合成モデルをロードします。すでにロード済みの場合は何も行われません。<br>\n実行しなくても他の API は利用できますが、音声合成の初回実行時に時間がかかることがあります。',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      aivm_model_uuid: v.pipe(
        v.string(),
        v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAivmModelsAivmModelUuidUnload = os
  .route({
    method: 'POST',
    path: '/aivm_models/{aivm_model_uuid}/unload',
    tags: ['音声合成モデル管理'],
    summary: '指定された音声合成モデルをアンロードする',
    description: '指定された音声合成モデルをアンロードします。',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      aivm_model_uuid: v.pipe(
        v.string(),
        v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAivmModelsAivmModelUuidUpdate = os
  .route({
    method: 'POST',
    path: '/aivm_models/{aivm_model_uuid}/update',
    tags: ['音声合成モデル管理'],
    summary: '指定された音声合成モデルを更新する',
    description:
      'AivisHub から指定された音声合成モデルの一番新しいバージョンをダウンロードし、\nインストール済みの音声合成モデルへ上書き更新します。',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      aivm_model_uuid: v.pipe(
        v.string(),
        v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAivmModelsAivmModelUuidUninstall = os
  .route({
    method: 'DELETE',
    path: '/aivm_models/{aivm_model_uuid}/uninstall',
    tags: ['音声合成モデル管理'],
    summary: '指定された音声合成モデルをアンインストールする',
    description: '指定された音声合成モデルをアンインストールします。',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      aivm_model_uuid: v.pipe(
        v.string(),
        v.description('AIVM マニフェスト記載の音声合成モデルの UUID'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
