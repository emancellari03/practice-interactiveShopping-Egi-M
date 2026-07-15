const itemInput = document.getElementById('itemInput');
const addItemButton = document.getElementById('addButton');
const shoppingList = document.getElementById('shoppingList');

addItemButton.addEventListener('click', () => {
    const itemText = itemInput.value;

    if (itemText === '') {
        alert('Please enter an item.');
        return;
    }

    const listItem = document.createElement('li');

    const itemSpan = document.createElement('span');
    itemSpan.textContent = itemText;

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';

    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';

    editButton.addEventListener('click', () => {
        if (editButton.textContent === 'Edit') {
            const editInput = document.createElement('input');

            editInput.value = itemSpan.textContent;
            listItem.replaceChild(editInput, itemSpan);
            editButton.textContent = 'Save';
        } else {
            const editInput = listItem.querySelector('input');
            itemSpan.textContent = editInput.value;
            listItem.replaceChild(itemSpan, editInput);
            editButton.textContent = 'Edit';
        }
    });

    removeButton.addEventListener('click', () => {
        listItem.remove();
    });

    listItem.appendChild(itemSpan);
    listItem.appendChild(editButton);
    listItem.appendChild(removeButton);

    shoppingList.appendChild(listItem);
    itemInput.value = '';
});