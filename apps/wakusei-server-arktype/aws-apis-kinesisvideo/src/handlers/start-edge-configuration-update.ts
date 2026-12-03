import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeletionConfigSchema,
  HubDeviceArnSchema,
  RecorderConfigSchema,
  StartEdgeConfigurationUpdateOutputSchema,
  UploaderConfigSchema,
} from '../components'

export const postStartEdgeConfigurationUpdate = os
  .route({
    method: 'POST',
    path: '/startEdgeConfigurationUpdate',
    description:
      '<p>An asynchronous API that updates a stream’s existing edge configuration. The Kinesis Video Stream will sync the stream’s edge configuration with the Edge Agent IoT Greengrass component that runs on an IoT Hub Device, setup at your premise. The time to sync can vary and depends on the connectivity of the Hub Device. The <code>SyncStatus</code> will be updated as the edge configuration is acknowledged, and synced with the Edge Agent. </p> <p>If this API is invoked for the first time, a new edge configuration will be created for the stream, and the sync status will be set to <code>SYNCING</code>. You will have to wait for the sync status to reach a terminal state such as: <code>IN_SYNC</code>, or <code>SYNC_FAILED</code>, before using this API again. If you invoke this API during the syncing process, a <code>ResourceInUseException</code> will be thrown. The connectivity of the stream’s edge configuration and the Edge Agent will be retried for 15 minutes. After 15 minutes, the status will transition into the <code>SYNC_FAILED</code> state.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'StreamName?': type('string')
        .and(/[a-zA-Z0-9_.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        ),
      'StreamARN?': type('string')
        .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          ' The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        ),
      EdgeConfig: type({
        'HubDeviceArn?': type(HubDeviceArnSchema).and(
          type('unknown').describe(
            'The "<b>Internet of Things (IoT) Thing</b>" Arn of the stream.',
          ),
        ),
        'RecorderConfig?': type(RecorderConfigSchema).and(
          type('unknown').describe(
            'The recorder configuration consists of the local <code>MediaSourceConfig</code> details, that are used as credentials to access the local media files streamed on the camera. ',
          ),
        ),
        'UploaderConfig?': type(UploaderConfigSchema).and(
          type('unknown').describe(
            'The uploader configuration contains the <code>ScheduleExpression</code> details that are used to schedule upload jobs for the recorded media files from the Edge Agent to a Kinesis Video Stream.',
          ),
        ),
        'DeletionConfig?': type(DeletionConfigSchema).and(
          type('unknown').describe(
            'The deletion configuration is made up of the retention time (<code>EdgeRetentionInHours</code>) and local size configuration (<code>LocalSizeConfig</code>) details that are used to make the deletion.',
          ),
        ),
      }).describe(
        "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
      ),
    }),
  )
  .output(StartEdgeConfigurationUpdateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
