import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterPosts',
})
export class FilterPostsPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
