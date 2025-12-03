import React, { useState } from 'react'

const INITIAL_PERSON = [
    { id: 0, name: 'jack', age: 31, sex: '男' },
    { id: 1, name: 'jeffery', age: 22, sex: '男' },
    { id: 2, name: 'cara', age: 43, sex: '女' },
    { id: 3, name: 'william', age: 24, sex: '男' },
    { id: 4, name: 'eric', age: 15, sex: '男' },
    { id: 5, name: 'cindy', age: 26, sex: '女' }
];

const TABLE_HEADERS = [{ key: 'name', text: 'Name' }, { key: 'age', text: 'Age' }, { key: 'sex', text: 'Sex' }];

function TableRow({ person, setPersonList }) {
    return (
        <tr>
            <td>{person.name}</td>
            <td>{person.age}</td>
            <td>{person.sex}</td>
        </tr>
    );
}

function TableHead({ columnKey, text, onPersonList }) {
    const onSort = (e) => {
        const columnKey = e.target.getAttribute('column-key');
        onPersonList(prev => [...prev].sort((a, b) => {
            if (typeof a[columnKey] === 'string') {
                const x = a[columnKey].toLowerCase();
                const y = b[columnKey].toLowerCase();
                if (x > y) return 1;
                if (x < y) return -1;
                return 0;
            }
            return a[columnKey] - b[columnKey];
        }));
    }
    return (
        <th column-key={columnKey} style={{ cursor: 'pointer' }} onClick={onSort}>
            {text}
            {/* {sortOrder && (<span> {sortOrder}</span>)} */}
        </th>
    );
}

function App2() {
    const [personList, setPersonList] = useState(INITIAL_PERSON);
    // const [sortOrder, setSortOrder] = useState('');

    return (
        <table>
            <thead>
                <tr>
                    {TABLE_HEADERS.map(t => (<TableHead key={t.key} columnKey={t.key} text={t.text} onPersonList={setPersonList} />))}
                </tr>
            </thead>
            <tbody>
                {personList.map(person => (<TableRow key={person.id} person={person} />))}
            </tbody>
        </table>
    );
}

export default App2;