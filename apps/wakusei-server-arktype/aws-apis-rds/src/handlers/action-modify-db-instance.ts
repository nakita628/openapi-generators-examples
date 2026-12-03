import { os } from '@orpc/server'
import { type } from 'arktype'
import { LogTypeListSchema, ProcessorFeatureSchema, StringSchema } from '../components'

export const getActionModifyDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBInstance',
    description:
      'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <code>DescribeValidDBInstanceModifications</code> before you call <code>ModifyDBInstance</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBInstanceIdentifier: type('string'),
      'AllocatedStorage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DBInstanceClass?': type('string'),
      'DBSubnetGroupName?': type('string'),
      'DBSecurityGroups?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'MasterUserPassword?': type('string'),
      'DBParameterGroupName?': type('string'),
      'BackupRetentionPeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'PreferredBackupWindow?': type('string'),
      'PreferredMaintenanceWindow?': type('string'),
      'MultiAZ?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'EngineVersion?': type('string'),
      'AllowMajorVersionUpgrade?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'AutoMinorVersionUpgrade?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'LicenseModel?': type('string'),
      'Iops?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'OptionGroupName?': type('string'),
      'NewDBInstanceIdentifier?': type('string'),
      'StorageType?': type('string'),
      'TdeCredentialArn?': type('string'),
      'TdeCredentialPassword?': type('string'),
      'CACertificateIdentifier?': type('string'),
      'Domain?': type('string'),
      'DomainFqdn?': type('string'),
      'DomainOu?': type('string'),
      'DomainAuthSecretArn?': type('string'),
      'DomainDnsIps?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'CopyTagsToSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'MonitoringInterval?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DBPortNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'PubliclyAccessible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'MonitoringRoleArn?': type('string'),
      'DomainIAMRoleName?': type('string'),
      'DisableDomain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'PromotionTier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'EnableIAMDatabaseAuthentication?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'EnablePerformanceInsights?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'PerformanceInsightsKMSKeyId?': type('string'),
      'PerformanceInsightsRetentionPeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'CloudwatchLogsExportConfiguration?': type({
        'EnableLogTypes?': type(LogTypeListSchema).and(
          type('unknown').describe('The list of log types to enable.'),
        ),
        'DisableLogTypes?': type(LogTypeListSchema).and(
          type('unknown').describe('The list of log types to disable.'),
        ),
      }).describe(
        '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      ),
      'ProcessorFeatures?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ProcessorFeatureSchema).and('unknown')).array(),
      ),
      'UseDefaultProcessorFeatures?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'MaxAllocatedStorage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'CertificateRotationRestart?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'ReplicaMode?': type("'open-read-only' | 'mounted'"),
      'EnableCustomerOwnedIp?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'AwsBackupRecoveryPointArn?': type('string')
        .and(
          /^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\-]+:)?[a-z][a-z0-9\-]{0,255}$/,
        )
        .narrow((data, ctx) => [...data].length >= 43 || ctx.mustBe('at least 43 characters'))
        .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters')),
      'AutomationMode?': type("'full' | 'all-paused'"),
      'ResumeFullAutomationModeMinutes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NetworkType?': type('string'),
      'StorageThroughput?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ManageMasterUserPassword?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'RotateMasterUserPassword?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'MasterUserSecretKmsKeyId?': type('string'),
      'Engine?': type('string'),
      Action: type("'ModifyDBInstance'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBInstance = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBInstance',
    description:
      'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <code>DescribeValidDBInstanceModifications</code> before you call <code>ModifyDBInstance</code>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyDBInstance'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
