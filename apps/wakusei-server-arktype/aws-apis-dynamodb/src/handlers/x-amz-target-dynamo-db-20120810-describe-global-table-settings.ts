import { os } from '@orpc/server'
import {
  DescribeGlobalTableSettingsInputSchema,
  DescribeGlobalTableSettingsOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810DescribeGlobalTableSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings',
    description:
      '<p>Describes Region-specific settings for a global table.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V1.html">Version 2017.11.29 (Legacy)</a> of global tables. We recommend using <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> when creating new global tables, as it provides greater flexibility, higher efficiency and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you are using, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.DetermineVersion.html">Determining the version</a>. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_upgrade.html"> Updating global tables</a>. </p> </important>',
    successDescription: 'Success',
  })
  .input(DescribeGlobalTableSettingsInputSchema)
  .output(DescribeGlobalTableSettingsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
