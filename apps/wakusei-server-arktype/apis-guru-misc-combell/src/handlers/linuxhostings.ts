import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  LinuxHostingDetailSchema,
  LinuxHostingSchema,
  PhpVersionSchema,
  ScheduledTaskSchema,
  SshKeySchema,
} from '../components'

export const getLinuxhostings = os
  .route({
    method: 'GET',
    path: '/linuxhostings',
    tags: ['Linux hostings'],
    summary: 'Overview of linux hostings',
    successDescription: 'Success',
  })
  .input(
    type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
    }),
  )
  .output(type(LinuxHostingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLinuxhostingsDomainName = os
  .route({
    method: 'GET',
    path: '/linuxhostings/{domainName}',
    tags: ['Linux hostings'],
    summary: 'Linux hosting detail',
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('The Linux hosting domain name.'),
    }),
  )
  .output(LinuxHostingDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLinuxhostingsDomainNameFtpConfiguration = os
  .route({
    method: 'PUT',
    path: '/linuxhostings/{domainName}/ftp/configuration',
    tags: ['Linux hostings'],
    summary: 'Configure FTP',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      'enabled?': type('boolean').describe('Enable or disable FTP.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLinuxhostingsDomainNamePhpsettingsApcu = os
  .route({
    method: 'PUT',
    path: '/linuxhostings/{domainName}/phpsettings/apcu',
    tags: ['Linux hostings'],
    summary: 'Configure PHP APCu setting',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name'),
      'apcu_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The APcu size.',
      ),
      'enabled?': type('boolean').describe('Enables or disables APC.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLinuxhostingsDomainNamePhpsettingsAvailableversions = os
  .route({
    method: 'GET',
    path: '/linuxhostings/{domainName}/phpsettings/availableversions',
    tags: ['Linux hostings'],
    summary: 'Get the available PHP versions.',
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
    }),
  )
  .output(type(PhpVersionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLinuxhostingsDomainNamePhpsettingsMemorylimit = os
  .route({
    method: 'PUT',
    path: '/linuxhostings/{domainName}/phpsettings/memorylimit',
    tags: ['Linux hostings'],
    summary: 'Configure PHP memory limit',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      'memory_limit?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The php memory limit'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLinuxhostingsDomainNamePhpsettingsVersion = os
  .route({
    method: 'PUT',
    path: '/linuxhostings/{domainName}/phpsettings/version',
    tags: ['Linux hostings'],
    summary: 'Change the Linux hosting PHP version.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      'version?': type('string').describe('Php version'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLinuxhostingsDomainNameScheduledtasks = os
  .route({
    method: 'GET',
    path: '/linuxhostings/{domainName}/scheduledtasks',
    tags: ['Linux hostings'],
    summary: 'Overview of scheduled tasks',
    description: 'Manage scheduled tasks which are also manageable via the control panel.',
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
    }),
  )
  .output(type(ScheduledTaskSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLinuxhostingsDomainNameScheduledtasks = os
  .route({
    method: 'POST',
    path: '/linuxhostings/{domainName}/scheduledtasks',
    tags: ['Linux hostings'],
    summary: 'Add a scheduled task',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      'cron_expression?': type('string').describe(
        'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
      ),
      'enabled?': type('boolean').describe('Enabled.'),
      'id?': type('string').describe(
        'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
      ),
      'script_location?': type('string').describe(
        'Absolute path from this linux hosting to execute.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLinuxhostingsDomainNameScheduledtasksScheduledTaskId = os
  .route({
    method: 'GET',
    path: '/linuxhostings/{domainName}/scheduledtasks/{scheduledTaskId}',
    tags: ['Linux hostings'],
    summary: 'Get scheduled task detail',
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      scheduledTaskId: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      scheduled_task_id: type('string').describe('Id of the scheduled task.'),
    }),
  )
  .output(ScheduledTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLinuxhostingsDomainNameScheduledtasksScheduledTaskId = os
  .route({
    method: 'PUT',
    path: '/linuxhostings/{domainName}/scheduledtasks/{scheduledTaskId}',
    tags: ['Linux hostings'],
    summary: 'Configure a scheduled task',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      scheduledTaskId: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      scheduled_task_id: type('string').describe('Id of the scheduled task.'),
      'cron_expression?': type('string').describe(
        'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
      ),
      'enabled?': type('boolean').describe('Enabled.'),
      'id?': type('string').describe(
        'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
      ),
      'script_location?': type('string').describe(
        'Absolute path from this linux hosting to execute.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLinuxhostingsDomainNameScheduledtasksScheduledTaskId = os
  .route({
    method: 'DELETE',
    path: '/linuxhostings/{domainName}/scheduledtasks/{scheduledTaskId}',
    tags: ['Linux hostings'],
    summary: 'Delete a scheduled task',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      scheduledTaskId: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      scheduled_task_id: type('string').describe('Id of the scheduled task.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLinuxhostingsDomainNameSettingsGzipcompression = os
  .route({
    method: 'PUT',
    path: '/linuxhostings/{domainName}/settings/gzipcompression',
    tags: ['Linux hostings'],
    summary: 'Enable/disable GZIP compression',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name'),
      'enabled?': type('boolean').describe('Enabled'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLinuxhostingsDomainNameSitesSiteNameHostheaders = os
  .route({
    method: 'POST',
    path: '/linuxhostings/{domainName}/sites/{siteName}/hostheaders',
    tags: ['Linux hostings'],
    summary: 'Create a host header',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      siteName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      site_name: type('string').describe('Name of the site on the linux hosting.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLinuxhostingsDomainNameSitesSiteNameHttp2Configuration = os
  .route({
    method: 'PUT',
    path: '/linuxhostings/{domainName}/sites/{siteName}/http2/configuration',
    tags: ['Linux hostings'],
    summary: 'Configure HTTP/2',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      siteName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      site_name: type('string').describe(
        'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
      ),
      'enabled?': type('boolean').describe('Enable or disable HTTP/2.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLinuxhostingsDomainNameSshConfiguration = os
  .route({
    method: 'PUT',
    path: '/linuxhostings/{domainName}/ssh/configuration',
    tags: ['Linux hostings'],
    summary: 'Configure SSH',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      'enabled?': type('boolean').describe('Enable or disable SSH.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLinuxhostingsDomainNameSshKeys = os
  .route({
    method: 'GET',
    path: '/linuxhostings/{domainName}/ssh/keys',
    tags: ['Linux hostings'],
    summary: 'Overview of SSH keys',
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
    }),
  )
  .output(type(SshKeySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLinuxhostingsDomainNameSshKeys = os
  .route({
    method: 'POST',
    path: '/linuxhostings/{domainName}/ssh/keys',
    tags: ['Linux hostings'],
    summary: 'Add a SSH key',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      'public_key?': type('string').describe('Public key'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLinuxhostingsDomainNameSshKeysFingerprint = os
  .route({
    method: 'DELETE',
    path: '/linuxhostings/{domainName}/ssh/keys/{fingerprint}',
    tags: ['Linux hostings'],
    summary: 'Delete a SSH key',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      fingerprint: type('string').describe('Fingerprint of public key.'),
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLinuxhostingsDomainNameSslsettingsHostnameAutoredirect = os
  .route({
    method: 'PUT',
    path: '/linuxhostings/{domainName}/sslsettings/{hostname}/autoredirect',
    tags: ['Linux hostings'],
    summary: 'Configure auto redirect',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      hostname: type('string').describe('Specific hostname.'),
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      'enabled?': type('boolean').describe('Enabled'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLinuxhostingsDomainNameSslsettingsHostnameLetsencrypt = os
  .route({
    method: 'PUT',
    path: '/linuxhostings/{domainName}/sslsettings/{hostname}/letsencrypt',
    tags: ['Linux hostings'],
    summary: "Configure let's encrypt",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      hostname: type('string').describe('Specific hostname.'),
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      'enabled?': type('boolean').describe('Enabled'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLinuxhostingsDomainNameSubsites = os
  .route({
    method: 'POST',
    path: '/linuxhostings/{domainName}/subsites',
    tags: ['Linux hostings'],
    summary: 'Create a subsite',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      'path?': type('string').describe(
        'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLinuxhostingsDomainNameSubsitesSiteName = os
  .route({
    method: 'DELETE',
    path: '/linuxhostings/{domainName}/subsites/{siteName}',
    tags: ['Linux hostings'],
    summary: 'Delete a subsite',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      siteName: type('string'),
      domain_name: type('string').describe('Linux hosting domain name.'),
      site_name: type('string').describe('Name of the site on the linux hosting.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
