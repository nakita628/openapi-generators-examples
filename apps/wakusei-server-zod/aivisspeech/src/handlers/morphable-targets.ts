import { os } from '@orpc/server'
import * as z from 'zod'
import { MorphableTargetInfoSchema } from '../components'

export const postMorphableTargets = os
  .route({
    method: 'POST',
    path: '/morphable_targets',
    tags: ['音声合成'],
    summary: '指定したスタイルに対してエンジン内のキャラクターがモーフィングが可能か判定する',
    description:
      '指定されたベーススタイルに対してエンジン内の各キャラクターがモーフィング機能を利用可能か返します。<br>\nモーフィングの許可/禁止は `/speakers `の `speaker.supported_features.synthesis_morphing` に記載されています。<br>\nプロパティが存在しない場合は、モーフィングが許可されているとみなします。<br>\n返り値のスタイル ID は string 型なので注意。<br>\nAivisSpeech Engine では話者ごとに発声タイミングが異なる関係で実装不可能なため (動作こそするが聴くに耐えない) 、\n全ての話者でモーフィングが禁止されています。',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      core_version: z
        .string()
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
    }),
  )
  .output(z.array(z.record(z.string(), MorphableTargetInfoSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
