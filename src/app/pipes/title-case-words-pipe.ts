import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titleCaseWords',
})
export class TitleCaseWordsPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
