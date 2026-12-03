import { os } from '@orpc/server'
import * as v from 'valibot'

export const postTestComposer = os
  .route({
    method: 'POST',
    path: '/test/composer',
    tags: ['Test'],
    summary: 'Test composer.json & composer.lock file',
    description:
      'You can test your Composer packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `composer.json` and a `composer.lock`.',
  })
  .input(
    v.pipe(
      v.object({
        encoding: v.pipe(
          v.optional(v.picklist(['plain', 'base64']), 'base64'),
          v.description('the encoding for the manifest files sent.'),
        ),
        files: v.pipe(
          v.object({
            additional: v.pipe(
              v.array(v.any()),
              v.description('a lockfile encoded according the the "encoding" field.'),
            ),
            target: v.pipe(
              v.partial(v.object({ contents: v.string() })),
              v.description(
                'the `composer.json` file, encoded according the the "encoding" field.',
              ),
            ),
          }),
          v.description('The manifest files:'),
        ),
      }),
      v.metadata({
        examples: [
          {
            encoding: 'base64',
            files: {
              additional: [
                {
                  contents:
                    '{"_readme":["This file locks the dependencies of your project to a known state","Read more about it at https://getcomposer.org/doc/01-basic-usage.md#composer-lock-the-lock-file","This file is @generated automatically"],"content-hash":"3a3771e545494c4c098e639bd68602ba","packages":[{"name":"aws/aws-sdk-php","version":"3.0.0","source":{"type":"git","url":"https://github.com/aws/aws-sdk-php.git","reference":"4018c8f14a9e53003bb0417fa859c6a7ad57b53b"},"dist":{"type":"zip","url":"https://api.github.com/repos/aws/aws-sdk-php/zipball/4018c8f14a9e53003bb0417fa859c6a7ad57b53b","reference":"4018c8f14a9e53003bb0417fa859c6a7ad57b53b","shasum":""},"require":{"guzzlehttp/guzzle":"^5.3 || ^6.0.1","guzzlehttp/promises":"^1.0.0","guzzlehttp/psr7":"^1.0.0","mtdowling/jmespath.php":"^2.2","php":">=5.5"},"require-dev":{"ext-dom":"*","ext-json":"*","ext-openssl":"*","ext-pcre":"*","ext-simplexml":"*","ext-spl":"*","phpunit/phpunit":"^4.0"},"suggest":{"ext-curl":"To send requests using cURL","ext-openssl":"Allows working with CloudFront private distributions and verifying received SNS messages"},"type":"library","extra":{"branch-alias":{"dev-master":"3.0-dev"}},"autoload":{"psr-4":{"Aws\\":"src/"},"files":["src/functions.php"]},"notification-url":"https://packagist.org/downloads/","license":["Apache-2.0"],"authors":[{"name":"Amazon Web Services","homepage":"http://aws.amazon.com"}],"description":"AWS SDK for PHP - Use Amazon Web Services in your PHP project","homepage":"http://aws.amazon.com/sdkforphp","keywords":["amazon","aws","cloud","dynamodb","ec2","glacier","s3","sdk"],"time":"2015-05-27T20:07:42+00:00"},{"name":"doctrine/annotations","version":"v1.5.0","source":{"type":"git","url":"https://github.com/doctrine/annotations.git","reference":"5beebb01b025c94e93686b7a0ed3edae81fe3e7f"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/annotations/zipball/5beebb01b025c94e93686b7a0ed3edae81fe3e7f","reference":"5beebb01b025c94e93686b7a0ed3edae81fe3e7f","shasum":""},"require":{"doctrine/lexer":"1.*","php":"^7.1"},"require-dev":{"doctrine/cache":"1.*","phpunit/phpunit":"^5.7"},"type":"library","extra":{"branch-alias":{"dev-master":"1.5.x-dev"}},"autoload":{"psr-4":{"Doctrine\\Common\\Annotations\\":"lib/Doctrine/Common/Annotations"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Docblock Annotations Parser","homepage":"http://www.doctrine-project.org","keywords":["annotations","docblock","parser"],"time":"2017-07-22T10:58:02+00:00"},{"name":"doctrine/cache","version":"v1.7.1","source":{"type":"git","url":"https://github.com/doctrine/cache.git","reference":"b3217d58609e9c8e661cd41357a54d926c4a2a1a"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/cache/zipball/b3217d58609e9c8e661cd41357a54d926c4a2a1a","reference":"b3217d58609e9c8e661cd41357a54d926c4a2a1a","shasum":""},"require":{"php":"~7.1"},"conflict":{"doctrine/common":">2.2,<2.4"},"require-dev":{"alcaeus/mongo-php-adapter":"^1.1","mongodb/mongodb":"^1.1","phpunit/phpunit":"^5.7","predis/predis":"~1.0"},"suggest":{"alcaeus/mongo-php-adapter":"Required to use legacy MongoDB driver"},"type":"library","extra":{"branch-alias":{"dev-master":"1.7.x-dev"}},"autoload":{"psr-4":{"Doctrine\\Common\\Cache\\":"lib/Doctrine/Common/Cache"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Caching library offering an object-oriented API for many cache backends","homepage":"http://www.doctrine-project.org","keywords":["cache","caching"],"time":"2017-08-25T07:02:50+00:00"},{"name":"doctrine/collections","version":"v1.5.0","source":{"type":"git","url":"https://github.com/doctrine/collections.git","reference":"a01ee38fcd999f34d9bfbcee59dbda5105449cbf"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/collections/zipball/a01ee38fcd999f34d9bfbcee59dbda5105449cbf","reference":"a01ee38fcd999f34d9bfbcee59dbda5105449cbf","shasum":""},"require":{"php":"^7.1"},"require-dev":{"doctrine/coding-standard":"~0.1@dev","phpunit/phpunit":"^5.7"},"type":"library","extra":{"branch-alias":{"dev-master":"1.3.x-dev"}},"autoload":{"psr-0":{"Doctrine\\Common\\Collections\\":"lib/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Collections Abstraction library","homepage":"http://www.doctrine-project.org","keywords":["array","collections","iterator"],"time":"2017-07-22T10:37:32+00:00"},{"name":"doctrine/common","version":"v2.5.0","source":{"type":"git","url":"https://github.com/doctrine/common.git","reference":"cd8daf2501e10c63dced7b8b9b905844316ae9d3"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/common/zipball/cd8daf2501e10c63dced7b8b9b905844316ae9d3","reference":"cd8daf2501e10c63dced7b8b9b905844316ae9d3","shasum":""},"require":{"doctrine/annotations":"1.*","doctrine/cache":"1.*","doctrine/collections":"1.*","doctrine/inflector":"1.*","doctrine/lexer":"1.*","php":">=5.3.2"},"require-dev":{"phpunit/phpunit":"~3.7"},"type":"library","extra":{"branch-alias":{"dev-master":"2.6.x-dev"}},"autoload":{"psr-0":{"Doctrine\\Common\\":"lib/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Common Library for Doctrine projects","homepage":"http://www.doctrine-project.org","keywords":["annotations","collections","eventmanager","persistence","spl"],"time":"2015-04-02T19:55:44+00:00"},{"name":"doctrine/inflector","version":"v1.2.0","source":{"type":"git","url":"https://github.com/doctrine/inflector.git","reference":"e11d84c6e018beedd929cff5220969a3c6d1d462"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/inflector/zipball/e11d84c6e018beedd929cff5220969a3c6d1d462","reference":"e11d84c6e018beedd929cff5220969a3c6d1d462","shasum":""},"require":{"php":"^7.0"},"require-dev":{"phpunit/phpunit":"^6.2"},"type":"library","extra":{"branch-alias":{"dev-master":"1.2.x-dev"}},"autoload":{"psr-4":{"Doctrine\\Common\\Inflector\\":"lib/Doctrine/Common/Inflector"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Common String Manipulations with regard to casing and singular/plural rules.","homepage":"http://www.doctrine-project.org","keywords":["inflection","pluralize","singularize","string"],"time":"2017-07-22T12:18:28+00:00"},{"name":"doctrine/lexer","version":"v1.0.1","source":{"type":"git","url":"https://github.com/doctrine/lexer.git","reference":"83893c552fd2045dd78aef794c31e694c37c0b8c"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/lexer/zipball/83893c552fd2045dd78aef794c31e694c37c0b8c","reference":"83893c552fd2045dd78aef794c31e694c37c0b8c","shasum":""},"require":{"php":">=5.3.2"},"type":"library","extra":{"branch-alias":{"dev-master":"1.0.x-dev"}},"autoload":{"psr-0":{"Doctrine\\Common\\Lexer\\":"lib/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Base library for a lexer that can be used in Top-Down, Recursive Descent Parsers.","homepage":"http://www.doctrine-project.org","keywords":["lexer","parser"],"time":"2014-09-09T13:34:57+00:00"},{"name":"guzzlehttp/guzzle","version":"6.3.0","source":{"type":"git","url":"https://github.com/guzzle/guzzle.git","reference":"f4db5a78a5ea468d4831de7f0bf9d9415e348699"},"dist":{"type":"zip","url":"https://api.github.com/repos/guzzle/guzzle/zipball/f4db5a78a5ea468d4831de7f0bf9d9415e348699","reference":"f4db5a78a5ea468d4831de7f0bf9d9415e348699","shasum":""},"require":{"guzzlehttp/promises":"^1.0","guzzlehttp/psr7":"^1.4","php":">=5.5"},"require-dev":{"ext-curl":"*","phpunit/phpunit":"^4.0 || ^5.0","psr/log":"^1.0"},"suggest":{"psr/log":"Required for using the Log middleware"},"type":"library","extra":{"branch-alias":{"dev-master":"6.2-dev"}},"autoload":{"files":["src/functions_include.php"],"psr-4":{"GuzzleHttp\\":"src/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Michael Dowling","email":"mtdowling@gmail.com","homepage":"https://github.com/mtdowling"}],"description":"Guzzle is a PHP HTTP client library","homepage":"http://guzzlephp.org/","keywords":["client","curl","framework","http","http client","rest","web service"],"time":"2017-06-22T18:50:49+00:00"},{"name":"guzzlehttp/promises","version":"v1.3.1","source":{"type":"git","url":"https://github.com/guzzle/promises.git","reference":"a59da6cf61d80060647ff4d3eb2c03a2bc694646"},"dist":{"type":"zip","url":"https://api.github.com/repos/guzzle/promises/zipball/a59da6cf61d80060647ff4d3eb2c03a2bc694646","reference":"a59da6cf61d80060647ff4d3eb2c03a2bc694646","shasum":""},"require":{"php":">=5.5.0"},"require-dev":{"phpunit/phpunit":"^4.0"},"type":"library","extra":{"branch-alias":{"dev-master":"1.4-dev"}},"autoload":{"psr-4":{"GuzzleHttp\\Promise\\":"src/"},"files":["src/functions_include.php"]},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Michael Dowling","email":"mtdowling@gmail.com","homepage":"https://github.com/mtdowling"}],"description":"Guzzle promises library","keywords":["promise"],"time":"2016-12-20T10:07:11+00:00"},{"name":"guzzlehttp/psr7","version":"1.4.2","source":{"type":"git","url":"https://github.com/guzzle/psr7.git","reference":"f5b8a8512e2b58b0071a7280e39f14f72e05d87c"},"dist":{"type":"zip","url":"https://api.github.com/repos/guzzle/psr7/zipball/f5b8a8512e2b58b0071a7280e39f14f72e05d87c","reference":"f5b8a8512e2b58b0071a7280e39f14f72e05d87c","shasum":""},"require":{"php":">=5.4.0","psr/http-message":"~1.0"},"provide":{"psr/http-message-implementation":"1.0"},"require-dev":{"phpunit/phpunit":"~4.0"},"type":"library","extra":{"branch-alias":{"dev-master":"1.4-dev"}},"autoload":{"psr-4":{"GuzzleHttp\\Psr7\\":"src/"},"files":["src/functions_include.php"]},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Michael Dowling","email":"mtdowling@gmail.com","homepage":"https://github.com/mtdowling"},{"name":"Tobias Schultze","homepage":"https://github.com/Tobion"}],"description":"PSR-7 message implementation that also provides common utility methods","keywords":["http","message","request","response","stream","uri","url"],"time":"2017-03-20T17:10:46+00:00"},{"name":"mtdowling/jmespath.php","version":"2.4.0","source":{"type":"git","url":"https://github.com/jmespath/jmespath.php.git","reference":"adcc9531682cf87dfda21e1fd5d0e7a41d292fac"},"dist":{"type":"zip","url":"https://api.github.com/repos/jmespath/jmespath.php/zipball/adcc9531682cf87dfda21e1fd5d0e7a41d292fac","reference":"adcc9531682cf87dfda21e1fd5d0e7a41d292fac","shasum":""},"require":{"php":">=5.4.0"},"require-dev":{"phpunit/phpunit":"~4.0"},"bin":["bin/jp.php"],"type":"library","extra":{"branch-alias":{"dev-master":"2.0-dev"}},"autoload":{"psr-4":{"JmesPath\\":"src/"},"files":["src/JmesPath.php"]},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Michael Dowling","email":"mtdowling@gmail.com","homepage":"https://github.com/mtdowling"}],"description":"Declaratively specify how to extract elements from a JSON document","keywords":["json","jsonpath"],"time":"2016-12-03T22:08:25+00:00"},{"name":"psr/http-message","version":"1.0.1","source":{"type":"git","url":"https://github.com/php-fig/http-message.git","reference":"f6561bf28d520154e4b0ec72be95418abe6d9363"},"dist":{"type":"zip","url":"https://api.github.com/repos/php-fig/http-message/zipball/f6561bf28d520154e4b0ec72be95418abe6d9363","reference":"f6561bf28d520154e4b0ec72be95418abe6d9363","shasum":""},"require":{"php":">=5.3.0"},"type":"library","extra":{"branch-alias":{"dev-master":"1.0.x-dev"}},"autoload":{"psr-4":{"Psr\\Http\\Message\\":"src/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"PHP-FIG","homepage":"http://www.php-fig.org/"}],"description":"Common interface for HTTP messages","homepage":"https://github.com/php-fig/http-message","keywords":["http","http-message","psr","psr-7","request","response"],"time":"2016-08-06T14:39:51+00:00"},{"name":"psr/log","version":"1.0.2","source":{"type":"git","url":"https://github.com/php-fig/log.git","reference":"4ebe3a8bf773a19edfe0a84b6585ba3d401b724d"},"dist":{"type":"zip","url":"https://api.github.com/repos/php-fig/log/zipball/4ebe3a8bf773a19edfe0a84b6585ba3d401b724d","reference":"4ebe3a8bf773a19edfe0a84b6585ba3d401b724d","shasum":""},"require":{"php":">=5.3.0"},"type":"library","extra":{"branch-alias":{"dev-master":"1.0.x-dev"}},"autoload":{"psr-4":{"Psr\\Log\\":"Psr/Log/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"PHP-FIG","homepage":"http://www.php-fig.org/"}],"description":"Common interface for logging libraries","homepage":"https://github.com/php-fig/log","keywords":["log","psr","psr-3"],"time":"2016-10-10T12:19:37+00:00"},{"name":"symfony/icu","version":"v1.2.2","target-dir":"Symfony/Component/Icu","source":{"type":"git","url":"https://github.com/symfony/icu.git","reference":"d4d85d6055b87f394d941b45ddd3a9173e1e3d2a"},"dist":{"type":"zip","url":"https://api.github.com/repos/symfony/icu/zipball/d4d85d6055b87f394d941b45ddd3a9173e1e3d2a","reference":"d4d85d6055b87f394d941b45ddd3a9173e1e3d2a","shasum":""},"require":{"ext-intl":"*","lib-icu":">=4.4","php":">=5.3.3","symfony/intl":"~2.3"},"type":"library","autoload":{"psr-0":{"Symfony\\Component\\Icu\\":""}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Symfony Community","homepage":"http://symfony.com/contributors"},{"name":"Bernhard Schussek","email":"bschussek@gmail.com"}],"description":"Contains an excerpt of the ICU data and classes to load it.","homepage":"http://symfony.com","keywords":["icu","intl"],"abandoned":"symfony/intl","time":"2014-07-25T09:58:17+00:00"},{"name":"symfony/symfony","version":"v2.3.1","source":{"type":"git","url":"https://github.com/symfony/symfony.git","reference":"0902c606b4df1161f5b786ae89f37b71380b1f23"},"dist":{"type":"zip","url":"https://api.github.com/repos/symfony/symfony/zipball/0902c606b4df1161f5b786ae89f37b71380b1f23","reference":"0902c606b4df1161f5b786ae89f37b71380b1f23","shasum":""},"require":{"doctrine/common":"~2.2","php":">=5.3.3","psr/log":"~1.0","symfony/icu":"~1.0","twig/twig":"~1.11"},"replace":{"symfony/browser-kit":"self.version","symfony/class-loader":"self.version","symfony/config":"self.version","symfony/console":"self.version","symfony/css-selector":"self.version","symfony/debug":"self.version","symfony/dependency-injection":"self.version","symfony/doctrine-bridge":"self.version","symfony/dom-crawler":"self.version","symfony/event-dispatcher":"self.version","symfony/filesystem":"self.version","symfony/finder":"self.version","symfony/form":"self.version","symfony/framework-bundle":"self.version","symfony/http-foundation":"self.version","symfony/http-kernel":"self.version","symfony/intl":"self.version","symfony/locale":"self.version","symfony/monolog-bridge":"self.version","symfony/options-resolver":"self.version","symfony/process":"self.version","symfony/propel1-bridge":"self.version","symfony/property-access":"self.version","symfony/proxy-manager-bridge":"self.version","symfony/routing":"self.version","symfony/security":"self.version","symfony/security-bundle":"self.version","symfony/serializer":"self.version","symfony/stopwatch":"self.version","symfony/swiftmailer-bridge":"self.version","symfony/templating":"self.version","symfony/translation":"self.version","symfony/twig-bridge":"self.version","symfony/twig-bundle":"self.version","symfony/validator":"self.version","symfony/web-profiler-bundle":"self.version","symfony/yaml":"self.version"},"require-dev":{"doctrine/data-fixtures":"1.0.*","doctrine/dbal":"~2.2","doctrine/orm":"~2.2,>=2.2.3","ircmaxell/password-compat":"1.0.*","monolog/monolog":"~1.3","ocramius/proxy-manager":">=0.3.1,<0.4-dev","propel/propel1":"1.6.*"},"type":"library","extra":{"branch-alias":{"dev-master":"2.3-dev"}},"autoload":{"psr-0":{"Symfony\\":"src/"},"classmap":["src/Symfony/Component/HttpFoundation/Resources/stubs","src/Symfony/Component/Intl/Resources/stubs"],"files":["src/Symfony/Component/Intl/Resources/stubs/functions.php"]},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Symfony Community","homepage":"http://symfony.com/contributors"},{"name":"Fabien Potencier","email":"fabien@symfony.com"}],"description":"The Symfony PHP framework","homepage":"http://symfony.com","keywords":["framework"],"time":"2013-06-11T11:46:38+00:00"},{"name":"twig/twig","version":"v1.35.0","source":{"type":"git","url":"https://github.com/twigphp/Twig.git","reference":"daa657073e55b0a78cce8fdd22682fddecc6385f"},"dist":{"type":"zip","url":"https://api.github.com/repos/twigphp/Twig/zipball/daa657073e55b0a78cce8fdd22682fddecc6385f","reference":"daa657073e55b0a78cce8fdd22682fddecc6385f","shasum":""},"require":{"php":">=5.3.3"},"require-dev":{"psr/container":"^1.0","symfony/debug":"~2.7","symfony/phpunit-bridge":"~3.3@dev"},"type":"library","extra":{"branch-alias":{"dev-master":"1.35-dev"}},"autoload":{"psr-0":{"Twig_":"lib/"},"psr-4":{"Twig\\":"src/"}},"notification-url":"https://packagist.org/downloads/","license":["BSD-3-Clause"],"authors":[{"name":"Fabien Potencier","email":"fabien@symfony.com","homepage":"http://fabien.potencier.org","role":"Lead Developer"},{"name":"Armin Ronacher","email":"armin.ronacher@active-4.com","role":"Project Founder"},{"name":"Twig Team","homepage":"http://twig.sensiolabs.org/contributors","role":"Contributors"}],"description":"Twig, the flexible, fast, and secure template language for PHP","homepage":"http://twig.sensiolabs.org","keywords":["templating"],"time":"2017-09-27T18:06:46+00:00"},{"name":"yiisoft/yii","version":"1.1.14","source":{"type":"git","url":"https://github.com/yiisoft/yii.git","reference":"f0fee98ee84f70f1f3652f65562c9670e919cb4e"},"dist":{"type":"zip","url":"https://api.github.com/repos/yiisoft/yii/zipball/f0fee98ee84f70f1f3652f65562c9670e919cb4e","reference":"f0fee98ee84f70f1f3652f65562c9670e919cb4e","shasum":""},"require":{"php":">=5.1.0"},"bin":["framework/yiic"],"type":"library","notification-url":"https://packagist.org/downloads/","license":["BSD-3-Clause"],"authors":[{"name":"Qiang Xue","email":"qiang.xue@gmail.com","homepage":"http://www.yiiframework.com/","role":"Founder and project lead"},{"name":"Alexander Makarov","email":"sam@rmcreative.ru","homepage":"http://rmcreative.ru/","role":"Core framework development"},{"name":"Maurizio Domba","homepage":"http://mdomba.info/","role":"Core framework development"},{"name":"Carsten Brandt","email":"mail@cebe.cc","homepage":"http://cebe.cc/","role":"Core framework development"},{"name":"Wei Zhuo","email":"weizhuo@gmail.com","role":"Project site maintenance and development"},{"name":"Sebastián Thierer","email":"sebas@artfos.com","role":"Component development"},{"name":"Jeffrey Winesett","email":"jefftulsa@gmail.com","role":"Documentation and marketing"},{"name":"Timur Ruziev","email":"resurtm@gmail.com","homepage":"http://resurtm.com/","role":"Core framework development"},{"name":"Paul Klimov","email":"klimov.paul@gmail.com","role":"Core framework development"}],"description":"Yii Web Programming Framework","homepage":"http://www.yiiframework.com/","keywords":["framework","yii"],"time":"2013-08-12T00:12:08+00:00"},{"name":"zendframework/zendframework","version":"2.1.0","source":{"type":"git","url":"https://github.com/zendframework/zendframework.git","reference":"345a8cbedbe8de8a25bf18579fe54d169ac5075a"},"dist":{"type":"zip","url":"https://api.github.com/repos/zendframework/zendframework/zipball/345a8cbedbe8de8a25bf18579fe54d169ac5075a","reference":"345a8cbedbe8de8a25bf18579fe54d169ac5075a","shasum":""},"require":{"php":">=5.3.3"},"replace":{"zendframework/zend-authentication":"self.version","zendframework/zend-barcode":"self.version","zendframework/zend-cache":"self.version","zendframework/zend-captcha":"self.version","zendframework/zend-code":"self.version","zendframework/zend-config":"self.version","zendframework/zend-console":"self.version","zendframework/zend-crypt":"self.version","zendframework/zend-db":"self.version","zendframework/zend-debug":"self.version","zendframework/zend-di":"self.version","zendframework/zend-dom":"self.version","zendframework/zend-escaper":"self.version","zendframework/zend-eventmanager":"self.version","zendframework/zend-feed":"self.version","zendframework/zend-file":"self.version","zendframework/zend-filter":"self.version","zendframework/zend-form":"self.version","zendframework/zend-http":"self.version","zendframework/zend-i18n":"self.version","zendframework/zend-inputfilter":"self.version","zendframework/zend-json":"self.version","zendframework/zend-ldap":"self.version","zendframework/zend-loader":"self.version","zendframework/zend-log":"self.version","zendframework/zend-mail":"self.version","zendframework/zend-math":"self.version","zendframework/zend-memory":"self.version","zendframework/zend-mime":"self.version","zendframework/zend-modulemanager":"self.version","zendframework/zend-mvc":"self.version","zendframework/zend-navigation":"self.version","zendframework/zend-paginator":"self.version","zendframework/zend-permissions-acl":"self.version","zendframework/zend-permissions-rbac":"self.version","zendframework/zend-progressbar":"self.version","zendframework/zend-serializer":"self.version","zendframework/zend-server":"self.version","zendframework/zend-servicemanager":"self.version","zendframework/zend-session":"self.version","zendframework/zend-soap":"self.version","zendframework/zend-stdlib":"self.version","zendframework/zend-tag":"self.version","zendframework/zend-test":"self.version","zendframework/zend-text":"self.version","zendframework/zend-uri":"self.version","zendframework/zend-validator":"self.version","zendframework/zend-version":"self.version","zendframework/zend-view":"self.version","zendframework/zend-xmlrpc":"self.version"},"require-dev":{"doctrine/common":">=2.1","phpunit/phpunit":"3.7.*"},"suggest":{"doctrine/common":"Doctrine\\Common >=2.1 for annotation features","ext-intl":"ext/intl for i18n features","pecl-weakref":"Implementation of weak references for Zend\\Stdlib\\CallbackHandler","zendframework/zendpdf":"ZendPdf for creating PDF representations of barcodes","zendframework/zendservice-recaptcha":"ZendService\\ReCaptcha for rendering ReCaptchas in Zend\\Captcha and/or Zend\\Form"},"bin":["bin/classmap_generator.php"],"type":"library","extra":{"branch-alias":{"dev-master":"2.1-dev","dev-develop":"2.2-dev"}},"autoload":{"psr-0":{"Zend\\":"library/","ZendTest\\":"tests/"}},"notification-url":"https://packagist.org/downloads/","license":["BSD-3-Clause"],"description":"Zend Framework 2","homepage":"http://framework.zend.com/","keywords":["framework","zf2"],"time":"2013-01-30T16:46:21+00:00"}],"packages-dev":[],"aliases":[],"minimum-stability":"stable","stability-flags":[],"prefer-stable":false,"prefer-lowest":false,"platform":{"php":">=5.3.2"},"platform-dev":[]}',
                },
              ],
              target: {
                contents:
                  '{"name": "vulnerable/project","description": "A sample vulnerable project","require": {"php": ">=5.3.2","symfony/symfony": "v2.3.1","yiisoft/yii": "1.1.14","zendframework/zendframework": "2.1.0","aws/aws-sdk-php": "3.0.0","doctrine/common": "2.5.0"}}',
              },
            },
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestDepGraph = os
  .route({
    method: 'POST',
    path: '/test/dep-graph',
    tags: ['Test'],
    summary: 'Test Dep Graph',
    description:
      'Use this endpoint to find issues in a [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata).',
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      depGraph: v.pipe(
        v.object({
          graph: v.pipe(
            v.object({
              nodes: v.pipe(v.array(v.any()), v.description('Array of node objects.')),
              rootNodeId: v.pipe(v.string(), v.description('Root node id.')),
            }),
            v.description(
              'Graph object references each pkg and how they depend on each other through the deps property.',
            ),
          ),
          pkgManager: v.pipe(
            v.object({
              name: v.pipe(v.string(), v.description('Package manager name.')),
              repositories: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description(
                    'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
                  ),
                ),
              ),
            }),
            v.description('Package manager information.'),
          ),
          pkgs: v.pipe(v.array(v.any()), v.description('Array of package dependencies.')),
          schemaVersion: v.pipe(v.string(), v.description('Snyk DepGraph library schema version.')),
        }),
        v.description(
          'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestGolangdep = os
  .route({
    method: 'POST',
    path: '/test/golangdep',
    tags: ['Test'],
    summary: 'Test Gopkg.toml & Gopkg.lock File',
    description:
      'You can test your Go dep packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `Gopkg.toml` and a `Gopkg.lock`.',
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      encoding: v.optional(
        v.pipe(
          v.optional(v.picklist(['plain', 'base64']), 'base64'),
          v.description('the encoding for the manifest files sent.'),
        ),
      ),
      files: v.pipe(
        v.object({
          additional: v.pipe(
            v.array(v.any()),
            v.description('a lockfile encoded according the the "encoding" field.'),
          ),
          target: v.pipe(
            v.partial(v.object({ contents: v.string() })),
            v.description('the `Gopkg.toml` file, encoded according the the "encoding" field.'),
          ),
        }),
        v.description('The manifest files:'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestGovendor = os
  .route({
    method: 'POST',
    path: '/test/govendor',
    tags: ['Test'],
    summary: 'Test vendor.json File',
    description:
      'You can test your Go vendor packages for issues according to their manifest file using this action. It takes a JSON object containing a "target" `vendor.json`.',
  })
  .input(
    v.pipe(
      v.object({
        encoding: v.pipe(
          v.optional(v.picklist(['plain', 'base64']), 'base64'),
          v.description('the encoding for the manifest files sent.'),
        ),
        files: v.pipe(
          v.object({
            target: v.pipe(
              v.partial(v.object({ contents: v.string() })),
              v.description('the `vendor.json` file, encoded according the the "encoding" field.'),
            ),
          }),
          v.description('The manifest files:'),
        ),
      }),
      v.metadata({
        examples: [
          {
            encoding: 'base64',
            files: {
              target: {
                contents:
                  '{\\"comment\\":\\"\\",\\"ignore\\":\\"test\\",\\"package\\":[{\\"checksumSHA1\\":\\"o/3cn04KAiwC7NqNVvmfVTD+hgA=\\",\\"path\\":\\"github.com/Microsoft/go-winio\\",\\"revision\\":\\"78439966b38d69bf38227fbf57ac8a6fee70f69a\\",\\"revisionTime\\":\\"2017-08-04T20:09:54Z\\"},{\\"checksumSHA1\\":\\"GqIrOttKaO7k6HIaHQLPr3cY7rY=\\",\\"path\\":\\"github.com/containerd/continuity/pathdriver\\",\\"revision\\":\\"617902de2ab5e18974efd88a58eeef67ac82d127\\",\\"revisionTime\\":\\"2017-09-25T16:43:31Z\\"},{\\"checksumSHA1\\":\\"ndnAFCfsGC3upNQ6jAEwzxcurww=\\",\\"path\\":\\"github.com/docker/docker/pkg/longpath\\",\\"revision\\":\\"74a084162ce544fe995715ba47aa84d3d75b95c1\\",\\"revisionTime\\":\\"2017-09-26T16:09:50Z\\"},{\\"checksumSHA1\\":\\"IVWozKA/coqhti24Ss2b1nLrTSg=\\",\\"path\\":\\"github.com/docker/docker/pkg/mount\\",\\"revision\\":\\"74a084162ce544fe995715ba47aa84d3d75b95c1\\",\\"revisionTime\\":\\"2017-09-26T16:09:50Z\\"},{\\"checksumSHA1\\":\\"YdUAOhhc/C0zu+eYrJOJjDwr1/4=\\",\\"path\\":\\"github.com/docker/docker/pkg/symlink\\",\\"revision\\":\\"74a084162ce544fe995715ba47aa84d3d75b95c1\\",\\"revisionTime\\":\\"2017-09-26T16:09:50Z\\"},{\\"checksumSHA1\\":\\"UEMAKQqAyL9hs6RWxesQuYMQ3+I=\\",\\"path\\":\\"github.com/docker/docker/pkg/system\\",\\"revision\\":\\"74a084162ce544fe995715ba47aa84d3d75b95c1\\",\\"revisionTime\\":\\"2017-09-26T16:09:50Z\\"},{\\"checksumSHA1\\":\\"UmXGieuTJQOzJPspPJTVKKKMiUA=\\",\\"path\\":\\"github.com/docker/go-units\\",\\"revision\\":\\"0dadbb0345b35ec7ef35e228dabb8de89a65bf52\\",\\"revisionTime\\":\\"2017-01-27T09:51:30Z\\"},{\\"checksumSHA1\\":\\"RCARG9BoOH6jwbqnuix2Ne3K26w=\\",\\"path\\":\\"github.com/docker/libcontainer\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"OVGl5SGmF1HZmaG6JRmkyWiycYA=\\",\\"path\\":\\"github.com/docker/libcontainer/cgroups\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"q56oWh80PeIBiE/8nQ/Emz18ZZ8=\\",\\"path\\":\\"github.com/docker/libcontainer/cgroups/fs\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"3NQtWwKOT4BlnSWn0tTsy/N+XhU=\\",\\"path\\":\\"github.com/docker/libcontainer/console\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"WPIuCuWS1RkrGCHBRZuOJku7ZBc=\\",\\"path\\":\\"github.com/docker/libcontainer/devices\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"HLo2E8AWKNCwE2p7ndEkKc4SPnM=\\",\\"path\\":\\"github.com/docker/libcontainer/label\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"KYcr4bHkervvLS5wuH9w1+EhflY=\\",\\"path\\":\\"github.com/docker/libcontainer/mount\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"tvHnvhbm17pLR/fA2WXWYlY9aDs=\\",\\"path\\":\\"github.com/docker/libcontainer/mount/nodes\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"k9+kwIouq8vqmodLrGFp+9I7Jxs=\\",\\"path\\":\\"github.com/docker/libcontainer/netlink\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"ndpCrSi/XKZNCCrkjpQ2cgMIxKA=\\",\\"path\\":\\"github.com/docker/libcontainer/network\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"cfgnX7wKfSHOJ4mbhKyjAWizl+s=\\",\\"path\\":\\"github.com/docker/libcontainer/selinux\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"M7/2WUk1uzgdqc5Ce/k9UcSyv1M=\\",\\"path\\":\\"github.com/docker/libcontainer/system\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"2ZMmNaPI3TM4WyMjCw+h1jErSr0=\\",\\"path\\":\\"github.com/docker/libcontainer/utils\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"rJab1YdNhQooDiBWNnt7TLWPyBU=\\",\\"path\\":\\"github.com/pkg/errors\\",\\"revision\\":\\"2b3a18b5f0fb6b4f9190549597d3f962c02bc5eb\\",\\"revisionTime\\":\\"2017-09-10T13:46:14Z\\"},{\\"checksumSHA1\\":\\"BYvROBsiyAXK4sq6yhDe8RgT4LM=\\",\\"path\\":\\"github.com/sirupsen/logrus\\",\\"revision\\":\\"89742aefa4b206dcf400792f3bd35b542998eb3b\\",\\"revisionTime\\":\\"2017-08-22T13:27:46Z\\"},{\\"checksumSHA1\\":\\"nqWNlnMmVpt628zzvyo6Yv2CX5Q=\\",\\"path\\":\\"golang.org/x/crypto/ssh/terminal\\",\\"revision\\":\\"847319b7fc94cab682988f93da778204da164588\\",\\"revisionTime\\":\\"2017-08-18T09:57:21Z\\"},{\\"checksumSHA1\\":\\"uggjqMBFNJd11oNco2kbkAT641w=\\",\\"path\\":\\"golang.org/x/sys/unix\\",\\"revision\\":\\"429f518978ab01db8bb6f44b66785088e7fba58b\\",\\"revisionTime\\":\\"2017-09-20T21:38:28Z\\"},{\\"checksumSHA1\\":\\"pBPFzDGt3AVSRffB7ffiUnruFUk=\\",\\"path\\":\\"golang.org/x/sys/windows\\",\\"revision\\":\\"429f518978ab01db8bb6f44b66785088e7fba58b\\",\\"revisionTime\\":\\"2017-09-20T21:38:28Z\\"},{\\"checksumSHA1\\":\\"o5NrWoSkC+ugoK9D6ragLSrXHw0=\\",\\"path\\":\\"gopkg.in/square/go-jose.v2\\",\\"revision\\":\\"296c7f1463ec9b712176dc804dea0173d06dc728\\",\\"revisionTime\\":\\"2016-11-17T00:42:38Z\\",\\"version\\":\\"v2.0\\",\\"versionExact\\":\\"v2.0.1\\"},{\\"checksumSHA1\\":\\"j94zYNLTvPSnfnqVKJ4LUf++uX4=\\",\\"path\\":\\"gopkg.in/square/go-jose.v2/cipher\\",\\"revision\\":\\"296c7f1463ec9b712176dc804dea0173d06dc728\\",\\"revisionTime\\":\\"2016-11-17T00:42:38Z\\",\\"version\\":\\"v2.0\\",\\"versionExact\\":\\"v2.0.1\\"},{\\"checksumSHA1\\":\\"JFun0lWY9eqd80Js2iWsehu1gc4=\\",\\"path\\":\\"gopkg.in/square/go-jose.v2/json\\",\\"revision\\":\\"296c7f1463ec9b712176dc804dea0173d06dc728\\",\\"revisionTime\\":\\"2016-11-17T00:42:38Z\\",\\"version\\":\\"v2.0\\",\\"versionExact\\":\\"v2.0.1\\"}],\\"rootPath\\":\\"with-vuln\\"}',
              },
            },
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestGradle = os
  .route({
    method: 'POST',
    path: '/test/gradle',
    tags: ['Test'],
    summary: 'Test gradle file',
    description:
      'You can test your Gradle packages for issues according to their manifest file using this action. It takes a JSON object containing the "target" `build.gradle`.',
  })
  .input(
    v.pipe(
      v.object({
        encoding: v.pipe(
          v.optional(v.picklist(['plain', 'base64']), 'base64'),
          v.description('the encoding for the manifest files sent.'),
        ),
        files: v.pipe(
          v.object({
            target: v.pipe(
              v.object({
                contents: v.pipe(
                  v.string(),
                  v.description(
                    'The contents of the file, encoded according to the `encoding` field.',
                  ),
                ),
              }),
              v.description('the manifest file, encoded according the the "encoding" field.'),
            ),
          }),
          v.description('The manifest files:'),
        ),
      }),
      v.metadata({
        examples: [
          {
            encoding: 'base64',
            files: { target: { contents: "dependencies { compile 'axis:axis:1.4' }" } },
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestGradleGroupNameVersion = os
  .route({
    method: 'GET',
    path: '/test/gradle/{group}/{name}/{version}',
    tags: ['Test'],
    summary: 'Test for issues in a public package by group, name and version',
    description:
      'You can test `gradle` packages for issues according to their group, name and version. This is done via the maven endpoint (for Java), since the packages are hosted on maven central or a compatible repository. See "Maven" above for details.',
  })
  .input(
    v.object({
      group: v.string(),
      name: v.string(),
      version: v.string(),
      org: v.optional(v.string()),
      repository: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestMaven = os
  .route({
    method: 'POST',
    path: '/test/maven',
    tags: ['Test'],
    summary: 'Test maven file',
    description:
      'You can test your Maven packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `pom.xml`.\n\nAdditional manifest files, if they are needed, like parent `pom.xml` files, child poms, etc., according the the definitions in the target `pom.xml` file, should be supplied in the `additional` body parameter.',
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      repository: v.optional(v.string()),
      encoding: v.optional(
        v.pipe(
          v.optional(v.picklist(['plain', 'base64']), 'base64'),
          v.description('the encoding for the manifest files sent.'),
        ),
      ),
      files: v.pipe(
        v.object({
          additional: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description(
                'additional manifest files (if needed), encoded according the the "encoding" field.',
              ),
            ),
          ),
          target: v.pipe(
            v.object({
              contents: v.pipe(
                v.string(),
                v.description(
                  'The contents of the file, encoded according to the `encoding` field.',
                ),
              ),
            }),
            v.description(
              'the main/root manifest file, encoded according the the "encoding" field.',
            ),
          ),
        }),
        v.description('The manifest files:'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestMavenGroupIdArtifactIdVersion = os
  .route({
    method: 'GET',
    path: '/test/maven/{groupId}/{artifactId}/{version}',
    tags: ['Test'],
    summary: 'Test for issues in a public package by group id, artifact id and version',
    description:
      'You can test `maven` packages for issues according to their [coordinates](https://maven.apache.org/pom.html#Maven_Coordinates): group ID, artifact ID and version. The repository hosting the package may also be customized (see the `repository` query parameter).',
  })
  .input(
    v.object({
      groupId: v.string(),
      artifactId: v.string(),
      version: v.string(),
      org: v.optional(v.string()),
      repository: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestNpm = os
  .route({
    method: 'POST',
    path: '/test/npm',
    tags: ['Test'],
    summary: 'Test package.json & package-lock.json File',
    description:
      'You can test your npm packages for issues according to their manifest file & optional lockfile using this action. It takes a JSON object containing a "target" `package.json` and optionally a `package-lock.json`.',
  })
  .input(
    v.pipe(
      v.object({
        encoding: v.pipe(
          v.optional(v.picklist(['plain', 'base64']), 'base64'),
          v.description('the encoding for the manifest files sent.'),
        ),
        files: v.pipe(
          v.object({
            additional: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description(
                  'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
                ),
              ),
            ),
            target: v.pipe(
              v.object({
                contents: v.pipe(
                  v.string(),
                  v.description('the contents of `package.json` as a string.'),
                ),
              }),
              v.description('the `package.json` file, encoded according the the "encoding" field.'),
            ),
          }),
          v.description('The manifest files:'),
        ),
      }),
      v.metadata({
        examples: [
          {
            encoding: 'base64',
            files: {
              additional: [
                {
                  contents:
                    'eyAibmFtZSI6ICJzaGFsbG93LWdvb2YiLCAidmVyc2lvbiI6ICIwLjAuMSIsICJsb2NrZmlsZVZlcnNpb24iOiAxLCAicmVxdWlyZXMiOiB0cnVlLCAiZGVwZW5kZW5jaWVzIjogeyAibm9kZS11dWlkIjogeyAidmVyc2lvbiI6ICIxLjQuMCIsICJyZXNvbHZlZCI6ICJodHRwczovL3JlZ2lzdHJ5Lm5wbWpzLm9yZy9ub2RlLXV1aWQvLS9ub2RlLXV1aWQtMS40LjAudGd6IiwgImludGVncml0eSI6ICJzaGExLUIvbXlNM1Z5LzJKMXgzWGgxSVVUODZSZGVtVT0iIH0sICJxcyI6IHsgInZlcnNpb24iOiAiMC4wLjYiLCAicmVzb2x2ZWQiOiAiaHR0cHM6Ly9yZWdpc3RyeS5ucG1qcy5vcmcvcXMvLS9xcy0wLjAuNi50Z3oiLCAiaW50ZWdyaXR5IjogInNoYTEtU0JaWnQrVy9hbDZvbUFFTjVhN1RYclJwNFNRPSIgfSB9IH0K',
                },
              ],
              target: {
                contents:
                  'eyAibmFtZSI6ICJzaGFsbG93LWdvb2YiLCAidmVyc2lvbiI6ICIwLjAuMSIsICJkZXNjcmlwdGlvbiI6ICJBIHZ1bG5lcmFibGUgZGVtbyBhcHBsaWNhdGlvbiIsICJob21lcGFnZSI6ICJodHRwczovL3NueWsuaW8vIiwgInJlcG9zaXRvcnkiOiB7ICJ0eXBlIjogImdpdCIsICJ1cmwiOiAiaHR0cHM6Ly9naXRodWIuY29tL1NueWsvc2hhbGxvdy1nb29mIiB9LCAiZGVwZW5kZW5jaWVzIjogeyAibm9kZS11dWlkIjogIjEuNC4wIiwgInFzIjogIjAuMC42IiB9IH0K',
              },
            },
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestNpmPackageNameVersion = os
  .route({
    method: 'GET',
    path: '/test/npm/{packageName}/{version}',
    tags: ['Test'],
    summary: 'Test for issues in a public package by name and version',
    description: 'You can test `npm` packages for issues according to their name and version.',
  })
  .input(v.object({ packageName: v.string(), version: v.string(), org: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestPip = os
  .route({
    method: 'POST',
    path: '/test/pip',
    tags: ['Test'],
    summary: 'Test requirements.txt file',
    description:
      'You can test your pip packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `requirements.txt`.',
  })
  .input(
    v.pipe(
      v.object({
        encoding: v.pipe(
          v.optional(v.picklist(['plain', 'base64']), 'base64'),
          v.description('the encoding for the manifest files sent.'),
        ),
        files: v.pipe(
          v.object({
            target: v.pipe(
              v.object({
                contents: v.pipe(
                  v.string(),
                  v.description(
                    'the contents of `requirements.txt` as a string, encoded according to `encoding` above.',
                  ),
                ),
              }),
              v.description(
                'the `requirements.txt` file, encoded according the the "encoding" field.',
              ),
            ),
          }),
          v.description('The manifest files:'),
        ),
      }),
      v.metadata({
        examples: [
          {
            encoding: 'base64',
            files: { target: { contents: 'supervisor==3.1\\noauth2==1.5.211' } },
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestPipPackageNameVersion = os
  .route({
    method: 'GET',
    path: '/test/pip/{packageName}/{version}',
    tags: ['Test'],
    summary: 'Test for issues in a public package by name and version',
    description: 'You can test `pip` packages for issues according to their name and version.',
  })
  .input(v.object({ packageName: v.string(), version: v.string(), org: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestRubygems = os
  .route({
    method: 'POST',
    path: '/test/rubygems',
    tags: ['Test'],
    summary: 'Test gemfile.lock file',
    description:
      'You can test your rubygems applications for issues according to their lockfile using this action. It takes a JSON object containing a the "target" `Gemfile.lock`.',
  })
  .input(
    v.pipe(
      v.object({
        encoding: v.pipe(
          v.optional(v.picklist(['plain', 'base64']), 'base64'),
          v.description('the encoding for the manifest files sent.'),
        ),
        files: v.pipe(
          v.object({
            target: v.pipe(
              v.object({
                contents: v.pipe(
                  v.string(),
                  v.description('the contents of `Gemfile.lock` as a string.'),
                ),
              }),
              v.description('the `Gemfile.lock` file, encoded according the the "encoding" field.'),
            ),
          }),
          v.description('The manifest files:'),
        ),
      }),
      v.metadata({
        examples: [
          {
            encoding: 'base64',
            files: {
              target: {
                contents:
                  'GEM\\n remote: http://rubygems.org/\\n specs:\\n actionpack (4.2.5)\\n actionview (= 4.2.5)\\n activesupport (= 4.2.5)\\n rack (~> 1.6)\\n rack-test (~> 0.6.2)\\n rails-dom-testing (~> 1.0, >= 1.0.5)\\n rails-html-sanitizer (~> 1.0, >= 1.0.2)\\n actionview (4.2.5)\\n activesupport (= 4.2.5)\\n builder (~> 3.1)\\n erubis (~> 2.7.0)\\n rails-dom-testing (~> 1.0, >= 1.0.5)\\n rails-html-sanitizer (~> 1.0, >= 1.0.2)\\n activesupport (4.2.5)\\n i18n (~> 0.7)\\n json (~> 1.7, >= 1.7.7)\\n minitest (~> 5.1)\\n thread_safe (~> 0.3, >= 0.3.4)\\n tzinfo (~> 1.1)\\n builder (3.2.2)\\n erubis (2.7.0)\\n haml (3.1.4)\\n httparty (0.8.1)\\n multi_json\\n multi_xml\\n i18n (0.7.0)\\n json (1.8.3)\\n loofah (2.0.3)\\n nokogiri (>= 1.5.9)\\n mini_portile2 (2.1.0)\\n minitest (5.9.1)\\n multi_json (1.12.1)\\n multi_xml (0.5.5)\\n nokogiri (1.6.8.1)\\n mini_portile2 (~> 2.1.0)\\n rack (1.6.4)\\n rack-protection (1.5.3)\\n rack\\n rack-test (0.6.3)\\n rack (>= 1.0)\\n rails-deprecated_sanitizer (1.0.3)\\n activesupport (>= 4.2.0.alpha)\\n rails-dom-testing (1.0.7)\\n activesupport (>= 4.2.0.beta, < 5.0)\\n nokogiri (~> 1.6.0)\\n rails-deprecated_sanitizer (>= 1.0.1)\\n rails-html-sanitizer (1.0.3)\\n loofah (~> 2.0)\\n sinatra (1.3.2)\\n rack (~> 1.3, >= 1.3.6)\\n rack-protection (~> 1.2)\\n tilt (~> 1.3, >= 1.3.3)\\n thread_safe (0.3.5)\\n tilt (1.4.1)\\n tzinfo (1.2.2)\\n thread_safe (~> 0.1)\\n \\n PLATFORMS\\n ruby\\n \\n DEPENDENCIES\\n actionpack\\n haml\\n httparty\\n sinatra\\n \\n BUNDLED WITH\\n 1.13.2',
              },
            },
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestRubygemsGemNameVersion = os
  .route({
    method: 'GET',
    path: '/test/rubygems/{gemName}/{version}',
    tags: ['Test'],
    summary: 'Test for issues in a public gem by name and version',
    description: 'You can test `rubygems` packages for issues according to their name and version.',
  })
  .input(v.object({ gemName: v.string(), version: v.string(), org: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestSbt = os
  .route({
    method: 'POST',
    path: '/test/sbt',
    tags: ['Test'],
    summary: 'Test sbt file',
    description:
      'You can test your `sbt` packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `build.sbt`.',
  })
  .input(
    v.pipe(
      v.object({
        encoding: v.pipe(
          v.optional(v.picklist(['plain', 'base64']), 'base64'),
          v.description('the encoding for the manifest files sent.'),
        ),
        files: v.pipe(
          v.object({
            target: v.pipe(
              v.object({
                contents: v.pipe(
                  v.string(),
                  v.description(
                    'The contents of the file, encoded according to the `encoding` field.',
                  ),
                ),
              }),
              v.description('the manifest file, encoded according the the "encoding" field.'),
            ),
          }),
          v.description('The manifest files:'),
        ),
      }),
      v.metadata({
        examples: [
          {
            encoding: 'base64',
            files: {
              target: {
                contents:
                  '\\nname := \\"subsearch\\"\\n\\nassemblyJarName in assembly := s\\"subsearch-0.2.0.jar\\"\\n\\nscalaVersion := \\"2.11.8\\"\\n\\nscalacOptions ++= Seq(\\"-unchecked\\", \\"-deprecation\\")\\n\\nresolvers += Resolver.sonatypeRepo(\\"public\\")\\n\\nlibraryDependencies += \\"org.scalatest\\" % \\"scalatest_2.11\\" % \\"2.2.1\\" % \\"test\\"\\nlibraryDependencies += \\"org.scalamock\\" %% \\"scalamock-scalatest-support\\" % \\"3.2.2\\" % \\"test\\"\\nlibraryDependencies += \\"net.databinder.dispatch\\" %% \\"dispatch-core\\" % \\"0.11.2\\"\\nlibraryDependencies += \\"org.slf4j\\" % \\"slf4j-simple\\" % \\"1.6.6\\"\\nlibraryDependencies += \\"com.github.scopt\\" %% \\"scopt\\" % \\"3.4.0\\"\\nlibraryDependencies += \\"pl.project13.scala\\" %% \\"rainbow\\" % \\"0.2\\"\\nlibraryDependencies += \\"dnsjava\\" % \\"dnsjava\\" % \\"2.1.7\\"\\nlibraryDependencies += \\"com.typesafe.akka\\" %% \\"akka-actor\\" % \\"2.4.1\\"\\nlibraryDependencies += \\"org.scala-lang.modules\\" % \\"scala-jline\\" % \\"2.12.1\\"\\nlibraryDependencies += \\"net.ruippeixotog\\" %% \\"scala-scraper\\" % \\"1.0.0\\"',
              },
            },
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestSbtGroupIdArtifactIdVersion = os
  .route({
    method: 'GET',
    path: '/test/sbt/{groupId}/{artifactId}/{version}',
    tags: ['Test'],
    summary: 'Test for issues in a public package by group id, artifact id and version',
    description:
      'You can test `sbt` packages for issues according to their group ID, artifact ID and version. This is done via the maven endpoint (for Java), since the packages are hosted on maven central or a compatible repository. See "Maven" above for details.',
  })
  .input(
    v.object({
      groupId: v.string(),
      artifactId: v.string(),
      version: v.string(),
      org: v.optional(v.string()),
      repository: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestYarn = os
  .route({
    method: 'POST',
    path: '/test/yarn',
    tags: ['Test'],
    summary: 'Test package.json & yarn.lock File',
    description:
      'You can test your yarn packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `package.json` and a `yarn.lock`.',
  })
  .input(
    v.pipe(
      v.object({
        encoding: v.pipe(
          v.optional(v.picklist(['plain', 'base64']), 'plain'),
          v.description('the encoding for the manifest files sent.'),
        ),
        files: v.pipe(
          v.object({
            additional: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description(
                  'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
                ),
              ),
            ),
            target: v.pipe(
              v.object({
                contents: v.pipe(
                  v.string(),
                  v.description('the contents of `package.json` as a string.'),
                ),
              }),
              v.description('the `package.json` file, encoded according the the "encoding" field.'),
            ),
          }),
          v.description('The manifest files:'),
        ),
      }),
      v.metadata({
        examples: [
          {
            encoding: 'plain',
            files: {
              additional: [
                {
                  contents:
                    '# THIS IS AN AUTOGENERATED FILE. DO NOT EDIT THIS FILE DIRECTLY.\\r\\n# yarn lockfile v1\\r\\n\\r\\n\\r\\nnode-uuid@1.4.0:\\r\\n  version \\"1.4.0\\"\\r\\n  resolved \\"https:\\/\\/registry.yarnpkg.com\\/node-uuid\\/-\\/node-uuid-1.4.0.tgz#07f9b2337572ff6275c775e1d48513f3a45d7a65\\"\\r\\n  integrity sha1-B\\/myM3Vy\\/2J1x3Xh1IUT86RdemU=\\r\\n\\r\\nqs@0.0.6:\\r\\n  version \\"0.0.6\\"\\r\\n  resolved \\"https:\\/\\/registry.yarnpkg.com\\/qs\\/-\\/qs-0.0.6.tgz#481659b7e5bf6a5ea898010de5aed35eb469e124\\"\\r\\n  integrity sha1-SBZZt+W\\/al6omAEN5a7TXrRp4SQ=\\r\\n',
                },
              ],
              target: {
                contents:
                  '{ "name": "shallow-goof", "version": "0.0.1", "description": "A vulnerable demo application", "homepage": "https://snyk.io/", "repository": { "type": "git", "url": "https://github.com/Snyk/shallow-goof" }, "dependencies": { "node-uuid": "1.4.0", "qs": "0.0.6" } }',
              },
            },
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
