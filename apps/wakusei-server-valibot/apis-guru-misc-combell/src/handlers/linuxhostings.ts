import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      skip: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The number of items to skip in the resultset.'),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
        ),
      ),
    }),
  )
  .output(v.array(LinuxHostingSchema))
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('The Linux hosting domain name.')),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enable or disable FTP.'))),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name')),
      apcu_size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The APcu size.'),
        ),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enables or disables APC.'))),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
    }),
  )
  .output(v.array(PhpVersionSchema))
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      memory_limit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The php memory limit'),
        ),
      ),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      version: v.optional(v.pipe(v.string(), v.description('Php version'))),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
    }),
  )
  .output(v.array(ScheduledTaskSchema))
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      cron_expression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
          ),
        ),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled.'))),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
          ),
        ),
      ),
      script_location: v.optional(
        v.pipe(v.string(), v.description('Absolute path from this linux hosting to execute.')),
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
    v.object({
      domainName: v.string(),
      scheduledTaskId: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      scheduled_task_id: v.pipe(v.string(), v.description('Id of the scheduled task.')),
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
    v.object({
      domainName: v.string(),
      scheduledTaskId: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      scheduled_task_id: v.pipe(v.string(), v.description('Id of the scheduled task.')),
      cron_expression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
          ),
        ),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled.'))),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
          ),
        ),
      ),
      script_location: v.optional(
        v.pipe(v.string(), v.description('Absolute path from this linux hosting to execute.')),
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
    v.object({
      domainName: v.string(),
      scheduledTaskId: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      scheduled_task_id: v.pipe(v.string(), v.description('Id of the scheduled task.')),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name')),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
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
    v.object({
      domainName: v.string(),
      siteName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      site_name: v.pipe(v.string(), v.description('Name of the site on the linux hosting.')),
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
    v.object({
      domainName: v.string(),
      siteName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      site_name: v.pipe(
        v.string(),
        v.description(
          'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
        ),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enable or disable HTTP/2.'))),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enable or disable SSH.'))),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
    }),
  )
  .output(v.array(SshKeySchema))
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      public_key: v.optional(v.pipe(v.string(), v.description('Public key'))),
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
    v.object({
      fingerprint: v.pipe(v.string(), v.description('Fingerprint of public key.')),
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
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
    v.object({
      hostname: v.pipe(v.string(), v.description('Specific hostname.')),
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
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
    v.object({
      hostname: v.pipe(v.string(), v.description('Specific hostname.')),
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      path: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
          ),
        ),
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
    v.object({
      domainName: v.string(),
      siteName: v.string(),
      domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
      site_name: v.pipe(v.string(), v.description('Name of the site on the linux hosting.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
