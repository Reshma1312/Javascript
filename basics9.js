//Encapsulation
class Employee
{
    constructor(empid,empname,empsalary)
    {
        this.empid=empid;
        this.empname=empname
        this.empsalary=empsalary
    }

    getempid()
    {
        return this.empid
    }
    setempid(empid)
    {
        this.empid=this.empid
    }
    getempname()
    {
        return this.empname
    }
    setempname(empname)
    {
        this.empname=this.empname
    }
    getempsalary()
    {
        return this.empsalary
    }
    setempsalary(empsalary)
    {
        this.empsalary=this.empsalary
    }
}
let emp=new Employee(123,"reshma",5000)
console.log(emp.empid)
console.log(emp.empname)
console.log(emp.empsalary)
emp.setempid(2)
console.log(Employee)
