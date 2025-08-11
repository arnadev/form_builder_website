import React from 'react';
import { useSelector } from 'react-redux';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { RootState } from '../../store';
import FieldItem from './FieldItem';

const FieldList: React.FC = () => {
  const { fields } = useSelector((state: RootState) => state.formBuilder);
  
  if (fields.length === 0) {
    return (
      <div className="text-center text-gray-500 p-8">
        No fields added yet. Add your first field using the buttons above.
      </div>
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="space-y-4">
        {fields.map((field, index) => (
          <FieldItem
            key={field.id}
            field={field}
            index={index}
          />
        ))}
      </div>
    </DndProvider>
  );
};

export default FieldList;
