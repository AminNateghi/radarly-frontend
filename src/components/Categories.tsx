import { useEffect, useState } from 'react';
import type { ResponseDto } from '../types/interfaces';
import './Categories.css';

interface Props {
  data: ResponseDto[];
  onPressCategory: (category: string) => void;
}

export const Categories = ({ data, onPressCategory }: Props) => {
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    if (data) {
      const allCategories: string[] = [];

      data.forEach(item => {
        item.target.category.forEach(category => {
          if (!allCategories.includes(category)) {
            allCategories.push(category);
          }
        });
      });

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCategories(allCategories);
    }
  }, [data]);

  return (
    <div className='category'>
      <div
        className='btn-category'
        onClick={() => onPressCategory('all')}
      >
        All
      </div>
      <div
        className='btn-category'
        onClick={() => onPressCategory('only-online')}
      >
        OnlyOnline
      </div>
      {categories.map(item => (
        <div
          key={item.toLowerCase()}
          className='btn-category'
          onClick={() => onPressCategory(item)}
        >
          {item}
        </div>
      ))}
    </div>
  );
};
